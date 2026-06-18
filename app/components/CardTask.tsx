import { BsThreeDots } from "react-icons/bs";
import ButtonIcon from "./ButtonIcon";
import { FaCheckCircle, FaRegClock, FaRegEdit } from "react-icons/fa";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { DatePicker, Form, Input, Modal } from "antd";
import { MdOutlineRadioButtonUnchecked } from "react-icons/md";
import { useState } from "react";
import { PiPlus } from "react-icons/pi";
import Button from "./Button";
import ModalBase from "./ModalBase";
import type { ReactNode } from "react";
import type { DataTask, TaskManager } from "~/models/taskManager.model";
import { useSortable } from "@dnd-kit/react/sortable";
import {
  fetchCreateItemTask,
  fetchDeleteItemTask,
  fetchUpdateItemTask,
  fetchUpdateTask,
} from "~/services/taskManager";
import { PriorityEnum, StatusEnum } from "~/enums/taskManager.enum";
import { message } from "antd";
import dayjs from "dayjs";
import { CgLock } from "react-icons/cg";

import { IoTrashBinOutline } from "react-icons/io5";
import Droppable from "./Droppable";
import Sortable from "./SortTable";

type Props = {
  taskList: TaskManager;
  index: number;
  onEdit?: (task: DataTask) => void;
  onRemove?: () => void;
  onAddItem?: () => void;
  onReload?: () => void;
};

const getStatusStyles = (status: StatusEnum) => {
  switch (status) {
    case StatusEnum.todo:
      return { className: "bg-gray-200 text-gray-700", label: "Cần làm" };
    case StatusEnum.in_progress:
      return { className: "bg-blue-200 text-blue-700", label: "Đang làm" };
    case StatusEnum.done:
      return { className: "bg-green-200 text-green-700", label: "Hoàn thành" };
    default:
      return { className: "bg-gray-200 text-gray-700", label: status };
  }
};

const CardTask = ({
  taskList,
  index,
  onEdit,
  onRemove,
  onAddItem,
  onReload,
}: Props) => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [prevStatusMap, setPrevStatusMap] = useState<
    Record<string, StatusEnum>
  >({});
  const [addItem, setAddItem] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [newItemContent, setNewItemContent] = useState("");
  const [openEdit, setOpenEdit] = useState(false);
  const [openEditTitle, setOpenEditTitle] = useState(false);
  const [loadingItem, setLoadingItem] = useState(false);
  const [value, setValue] = useState(taskList.title);
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm<DataTask>();
  const { RangePicker } = DatePicker;
  console.log("taskList", taskList);
  const handleCreateItem = async () => {
    if (!newItemContent.trim()) return;
    try {
      setLoadingItem(true);
      const newTask: DataTask = {
        id: Date.now().toString(),
        content: newItemContent.trim(),
        description: "",
        status: StatusEnum.todo,
        priority: PriorityEnum.medium,
        dueDate: "",
        startDate: "",
      };
      await fetchCreateItemTask(taskList.id, newTask);
      setNewItemContent("");
      setAddItem(false);
      onReload?.();
      setLoadingItem(false);
      messageApi.success("Thêm thẻ thành công!");
    } catch (error) {
      console.error(error);
      messageApi.error("Thêm thẻ thất bại!");
    }
  };
  const handleUpdateTitle = async () => {
    if (value.trim() === "" || value.trim() === taskList.title) {
      setOpenEditTitle(false);
      setValue(taskList.title);
      return;
    }
    try {
      await fetchUpdateTask(taskList.id, {
        title: value.trim(),
        data: taskList.data,
      });
      messageApi.success("Cập nhật tiêu đề thành công!");
      onReload?.();
      setOpenEditTitle(false);
    } catch (error) {
      console.error(error);
      messageApi.error("Cập nhật tiêu đề thất bại!");
      setValue(taskList.title);
      setOpenEditTitle(false);
    }
  };
  const toggleCheck = async (task: DataTask) => {
    if (task.id === undefined) return;
    const idStr = task.id.toString();
    const isCurrentlyChecked =
      checkedMap[idStr] ?? task.status === StatusEnum.done;
    const newCheckedState = !isCurrentlyChecked;
    console.log("newCheckedState", newCheckedState);

    if (newCheckedState) {
      setPrevStatusMap((prev) => ({ ...prev, [idStr]: task.status }));
    }
    setCheckedMap((prev) => {
      console.log("Giá trị của prev:", prev);
      return {
        ...prev,
        [idStr]: newCheckedState,
      };
    });

    try {
      const targetStatus = newCheckedState
        ? StatusEnum.done
        : prevStatusMap[idStr] || StatusEnum.todo;

      const payload: DataTask = {
        ...task,
        status: targetStatus,
      };
      await fetchUpdateItemTask(taskList.id, payload);
      onReload?.();
    } catch (error) {
      console.error(error);
      messageApi.error("Cập nhật trạng thái thất bại!");
      setCheckedMap((prev) => ({
        ...prev,
        [idStr]: isCurrentlyChecked,
      }));
    }
  };
  const handleModalEditItemTask = (task: DataTask) => {
    form.setFieldsValue({
      id: task.id,
      content: task.content,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate,
      startDate: task.startDate,
    });
    setOpenEdit(true);
  };
  const handleDeleteTaskItem = async (itemId: string | number) => {
    Modal.confirm({
      title: "Xác nhận xoá",
      content: "Bạn có chắc chắn muốn xoá Task này không?",
      okText: "Xoá",
      cancelText: "Huỷ",
      okType: "danger",
      onOk: async () => {
        try {
          setLoadingItem(true);
          await fetchDeleteItemTask(taskList.id, itemId);
          onReload?.();
          setLoadingItem(false);
          messageApi.success("Xoá thẻ thành công!");
        } catch (error) {
          console.error(error);
          messageApi.error("Xoá thẻ thất bại!");
          setLoadingItem(false);
        }
      },
    });
  };
  const handleEditItemTask = async (values: any) => {
    try {
      setLoadingItem(true);
      const payload: DataTask = {
        id: values.id,
        content: values.content,
        description: values.description,
        status: values.status,
        priority: values.priority,
        startDate:
          values.date && values.date[0]
            ? values.date[0].format("DD/MM/YYYY HH:mm")
            : values.startDate,
        dueDate:
          values.date && values.date[1]
            ? values.date[1].format("DD/MM/YYYY HH:mm")
            : values.dueDate,
      };
      await fetchUpdateItemTask(taskList.id, payload);
      setOpenEdit(false);
      onReload?.();
      setLoadingItem(false);
      messageApi.success("Cập nhật thẻ thành công!");
    } catch (error) {
      console.error(error);
      messageApi.error("Cập nhật thẻ thất bại!");
      setLoadingItem(false);
    }
  };

  return (
    <Sortable
      id={taskList.id}
      index={index}
      type="column"
      accept={["item", "column"]}
      className={
        "bg-gray-200 p-4 rounded-xl min-w-68 w-68 flex flex-col max-h-[calc(90vh-140px)] h-min shrink-0"
      }
    >
      {contextHolder}
      <div className="flex items-center justify-between shrink-0">
        <span
          className={`${openEditTitle ? "hidden" : "block"} font-bold cursor-pointer`}
          onClick={() => setOpenEditTitle(true)}
        >
          {taskList.title}
        </span>
        {openEditTitle && (
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onPressEnter={handleUpdateTitle}
            onBlur={handleUpdateTitle}
            autoFocus
          ></Input>
        )}
        <div className="flex items-center gap-2 ">
          <span>{taskList.data.length}</span>

          <div className="relative">
            <ButtonIcon
              icon={<BsThreeDots className="h-5 w-5 text-black" />}
              onClick={() => setOpenModal(true)}
            />
            {openModal && (
              <ModalBase
                onClose={() => setOpenModal(false)}
                items={[
                  { key: 1, nameItem: "Thêm", onClick: onAddItem },
                  {
                    key: 2,
                    nameItem: "Chỉnh sửa",
                    onClick: () => {
                      setOpenEditTitle(true);
                    },
                  },
                  {
                    key: 3,
                    nameItem: "Xoá",
                    onClick: onRemove,
                  },
                ]}
              />
            )}
          </div>
        </div>
      </div>
      <div
        className="flex-1 overflow-y-auto mt-1 pr-1 scroll-smooth"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#a0aec0 transparent",
        }}
      >
        {taskList.data?.map((task, index) => {
          const taskId = task.id?.toString() ?? index.toString();
          console.log("task", task);
          const isChecked =
            checkedMap[taskId] ?? task.status === StatusEnum.done;
          console.log("checked", isChecked);
          return (
            <Sortable key={taskId} id={taskId} index={index} type="item" accept={["item"]}>
              <div className="group mt-2 mb-3 border-2 bg-white border-gray-300 rounded-md p-2 flex flex-col gap-2 hover:border-indigo-500 hover:cursor-pointer relative">
                <div className="flex items-center gap-2">
                  {isChecked ? (
                    <FaCheckCircle
                      className="text-green-500"
                      onClick={() => toggleCheck(task)}
                    />
                  ) : (
                    <MdOutlineRadioButtonUnchecked
                      onClick={() => toggleCheck(task)}
                    />
                  )}
                  <span className="text-sm font-medium">{task.content}</span>
                  <div className="flex flex-row gap-5">
                    <div className="hidden p-1 rounded-xl border border-gray-400 group-hover:block text-blue-500  hover:bg-gray-300 absolute right-8 top-1">
                      <FaRegEdit
                        className="h-4 w-4"
                        onClick={() => {
                          handleModalEditItemTask(task);
                        }}
                      />
                    </div>
                    <div className="hidden p-1 rounded-xl border border-gray-400 group-hover:block text-red-500 hover:bg-gray-300 absolute right-1 top-1">
                      <IoTrashBinOutline
                        onClick={(e) => {
                          if (task.id) handleDeleteTaskItem(task.id);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <span className="text-xs">Mô tả:</span>
                  <span className="text-xs break-all">{task.description}</span>
                </div>
                <div
                  className={`flex gap-1 w-fit p-1 px-2 rounded-md items-center ${getStatusStyles(task.status).className}`}
                >
                  <span className="text-xs font-semibold">
                    {getStatusStyles(task.status).label}
                  </span>
                </div>
                <div
                  className={`${task.startDate && task.dueDate != null ? "block" : "hidden"} flex gap-1 bg-amber-300 w-fit p-1 rounded-md items-center`}
                >
                  <FaRegClock />
                  <span className="text-xs">
                    {task.startDate} - {task.dueDate}
                  </span>
                </div>
              </div>
            </Sortable>
          );
        })}
      </div>

      <div className="shrink-0">
        {addItem && (
          <div className="flex w-full flex-col items-center gap-2 ">
            <Input
              placeholder="Nhập tiêu đề hoặc dán liên kết ...."
              value={newItemContent}
              onChange={(e) => setNewItemContent(e.target.value)}
              onPressEnter={handleCreateItem}
              disabled={loadingItem}
            />
            <div className="flex w-fit justify-between gap-2">
              <Button
                title={loadingItem ? "Đang thêm..." : "Thêm thẻ"}
                colorBg="bg-blue-500"
                colorText="text-white"
                onClick={handleCreateItem}
                loading={loadingItem}
              />
              <Button
                title="Huỷ"
                colorBg="bg-red-500"
                colorText="text-white"
                onClick={() => {
                  setAddItem(false);
                  setNewItemContent("");
                }}
                disabled={loadingItem}
              />
            </div>
          </div>
        )}
        <div
          className={`${addItem ? "hidden" : "block"} flex items-center gap-2 mt-2 text-sm cursor-pointer hover:bg-gray-300 rounded-md p-2`}
          onClick={() => setAddItem(true)}
        >
          <PiPlus />
          <span>Thêm thẻ</span>
        </div>
      </div>

      <Modal
        title="Chỉnh sửa thẻ"
        open={openEdit}
        onCancel={() => setOpenEdit(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleEditItemTask}>
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="status" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="priority" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="startDate" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="dueDate" hidden>
            <Input />
          </Form.Item>
          <Form.Item
            name="content"
            label="Nội dung"
            rules={[{ required: true, message: "Vui lòng nhập nội dung!" }]}
          >
            <Input placeholder="Nhập nội dung thẻ..." />
          </Form.Item>
          <Form.Item
            label="Chọn thời hạn"
            name="date"
            rules={[{ required: true, message: "Please input!" }]}
          >
            <RangePicker
              format="DD/MM/YYYY HH:mm"
              disabledDate={(current) =>
                current && current < dayjs().startOf("day")
              }
            />
          </Form.Item>
          <Form.Item label="Mô tả" name="description">
            <Input.TextArea />
          </Form.Item>

          <div className="flex justify-end gap-2 mt-4">
            <Button
              title="Huỷ"
              colorBg="bg-gray-300"
              colorText="text-black"
              onClick={() => setOpenEdit(false)}
            />
            <Button
              title={loadingItem ? "Đang lưu..." : "Lưu thay đổi"}
              colorBg="bg-blue-500"
              colorText="text-white"
              onClick={() => form.submit()}
              loading={loadingItem}
            />
          </div>
        </Form>
      </Modal>
    </Sortable>
  );
};
export default CardTask;
