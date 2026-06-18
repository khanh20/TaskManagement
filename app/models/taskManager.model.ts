import type { PriorityEnum, StatusEnum } from "~/enums/taskManager.enum";

export type DataTask = {
  id?: string | number;
  content: string;
  description: string;
  status: StatusEnum;
  priority: PriorityEnum;
  dueDate: string;
  startDate: string;
};
export type TaskManager = {
  id: number | string;
  title: string;
  data: DataTask[];
};

export type RequestTask = {
  title: string;
  data: DataTask[];
};

export type RequestItemTask = {
  idTask: string | number;
  data: DataTask;
};
