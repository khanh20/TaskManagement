import axios from "axios";
import type {
  DataTask,
  RequestItemTask,
  RequestTask,
  TaskManager,
} from "~/models/taskManager.model";

const TASK_MANAGER_API = import.meta.env.VITE_TASK_MANAGER_URL;

export const fetchGetTask = async () => {
  const response = await axios.get<TaskManager[]>(`${TASK_MANAGER_API}`);
  return response.data;
};

export const fetchCreateTask = async (value: RequestTask) => {
  const response = await axios.post<RequestTask>(`${TASK_MANAGER_API}`, value);
  return response.data;
};

export const fetchCreateItemTask = async (
  idTask: string | number,
  value: DataTask,
) => {
  const listResponse = await axios.get<TaskManager>(
    `${TASK_MANAGER_API}/${idTask}`,
  );
  const taskList = listResponse.data;
  const newTask = {
    ...value,
    id: value.id,
  };
  taskList.data = [...(taskList.data || []), newTask];

  const updateResponse = await axios.put<TaskManager>(
    `${TASK_MANAGER_API}/${idTask}`,
    taskList,
  );
  return updateResponse.data;
};
export const fetchUpdateItemTask = async (
  idTask: number | string,
  value: DataTask,
) => {
  const listResponse = await axios.get<TaskManager>(
    `${TASK_MANAGER_API}/${idTask}`,
  );
  const taskList = listResponse.data;
  taskList.data = taskList.data.map((task) =>
    task.id === value.id ? { ...task, ...value } : task,
  );

  const updateResponse = await axios.put<TaskManager>(
    `${TASK_MANAGER_API}/${idTask}`,
    taskList,
  );
  return updateResponse.data;
};

export const fetchUpdateTask = async (
  id: string | number,
  value: RequestTask,
) => {
  const response = await axios.put<RequestTask>(
    `${TASK_MANAGER_API}/${id}`,
    value,
  );
  return response.data;
};
export const fetchDeleteTask = async (id: number | string) => {
  const response = await axios.delete<TaskManager>(`${TASK_MANAGER_API}/${id}`);
  return response.data;
};
export const fetchDeleteItemTask = async (
  idTask: number | string,
  itemId: number | string,
) => {
  const listResponse = await axios.get<TaskManager>(
    `${TASK_MANAGER_API}/${idTask}`,
  );
  const taskList = listResponse.data;
  taskList.data = taskList.data.filter((task) => task.id !== itemId);

  const updateResponse = await axios.put<TaskManager>(
    `${TASK_MANAGER_API}/${idTask}`,
    taskList,
  );
  return updateResponse.data;
};
