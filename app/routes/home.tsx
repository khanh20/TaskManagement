import Header from "~/components/Header";
import type { Route } from "./+types/home";
import NavBar from "~/components/NavBar";
import Menu from "~/components/Menu";
import AddTask from "~/components/AddTask";
import CardTask from "~/components/CardTask";
import { useEffect, useState } from "react";
import Button from "~/components/Button";
import { Input, Modal, message } from "antd";
import {
  fetchCreateTask,
  fetchDeleteTask,
  fetchGetTask,
} from "~/services/taskManager";
import type { DataTask, TaskManager } from "~/models/taskManager.model";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Manager" },
    { name: "description", content: "Welcome to the Task Manager!" },
  ];
}

export default function Home() {
  const [addListOpen, setAddListOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [items, setItems] = useState<TaskManager[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDropped, setIsDropped] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const [columnOrder, setColumnOrder] = useState<string[]>([]);

  useEffect(() => {
    setColumnOrder((prevOrder) => {
      const newItems = items.map((list) => String(list.id));
      // Nếu chưa có order (lúc load trang), lấy toàn bộ từ items
      if (prevOrder.length === 0) return newItems;

      // Giữ lại thứ tự cũ, loại bỏ những cột đã bị xóa, thêm những cột mới vào cuối
      const updatedOrder = prevOrder.filter((id) => newItems.includes(id));
      const newIds = newItems.filter((id) => !prevOrder.includes(id));
      
      return [...updatedOrder, ...newIds];
    });
  }, [items]);
  const handleAddFormTask = async () => {
    if (!newListName.trim()) return;
    try {
      setLoading(true);
      await fetchCreateTask({ title: newListName.trim(), data: [] });
      const lists = await fetchGetTask();
      setItems(lists);
      setNewListName("");
      setAddListOpen(false);
      setLoading(false);
      messageApi.success("Tạo danh sách thành công!");
    } catch (error) {
      messageApi.error("Tạo danh sách thất bại!");
    }
  };

  const handleRemoveTask = (id: string | number) => {
    Modal.confirm({
      title: "Xác nhận xoá",
      content: "Bạn có chắc chắn muốn xoá danh sách này không?",
      okText: "Xoá",
      cancelText: "Huỷ",
      okType: "danger",
      onOk: async () => {
        try {
          await fetchDeleteTask(id);
          loadTasks();
          messageApi.success("Xoá danh sách thành công!");
        } catch (error) {
          messageApi.error("Xoá danh sách thất bại!");
        }
      },
    });
  };

  const loadTasks = async () => {
    try {
      const lists = await fetchGetTask();
      setItems(lists);
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <DragDropProvider
      onDragOver={(event) => {
        const { source, target } = event.operation;

        if (source?.type === "column") return;
        setItems((currentItems) => {
          // Chuyển TaskManager[] → Record<columnId, DataTask[]>
          const dataMap: Record<string, DataTask[]> = {};
          currentItems.forEach((list) => {
            dataMap[String(list.id)] = list.data;
          });

          const newDataMap = move(
            dataMap as Record<string, { id: string | number }[]>,
            event,
          );

          return currentItems.map((list) => ({
            ...list,
            data: (newDataMap[String(list.id)] || []) as DataTask[],
          }));
        });
      }}
      onDragEnd={(event) => {
        const { source, target } = event.operation;

        if (event.canceled || source?.type !== "column") return;

        setColumnOrder((columns) => move(columns, event));
      }}
    >
      <div className="bg-[#cd5a91] min-h-screen">
        {contextHolder}
        <Header />
        <NavBar />
        <div className="overflow-x-scroll scrollbar-none ">
          <div className="p-4 flex gap-4">
            {columnOrder
              .map((id) => items.find((item) => String(item.id) === id))
              .filter(Boolean)
              .map((list, index) => (
                list && (
                  <CardTask
                    key={list.id}
                    index={index}
                    taskList={list}
                    onAddItem={() => setAddListOpen(true)}
                    onRemove={() => handleRemoveTask(list.id)}
                    onReload={loadTasks}
                  />
                )
              ))}
            <AddTask
              hidden={addListOpen}
              onClick={() => {
                setAddListOpen(true);
              }}
            />
            {addListOpen && (
              <div className="bg-white p-2 rounded-md flex flex-col gap-2 min-w-68 w-68 shrink-0 h-min">
                <Input
                  placeholder="Nhập tên danh sách ...."
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  onPressEnter={handleAddFormTask}
                />
                <div className="flex justify-between gap-2">
                  <Button
                    title={loading ? "Đang tạo..." : "Thêm mới"}
                    colorBg="bg-blue-500"
                    colorText="text-white"
                    onClick={handleAddFormTask}
                    loading={loading}
                  ></Button>
                  <Button
                    title="Hủy"
                    colorBg="bg-red-500"
                    colorText="text-white"
                    onClick={() => {
                      setAddListOpen(false);
                      setNewListName("");
                    }}
                  ></Button>
                </div>
              </div>
            )}
          </div>
          <Menu />
        </div>
      </div>
    </DragDropProvider>
  );
}
