export interface GetTasksVariablesDto {
  status?: string;
  priority?: string;
  sortBy?: string;
  order?: string;
  page?: string;
  limit?: string;
}

export interface GetTaskByIdVariablesDto {
  id?: string;
}

export interface CreateTaskVariablesDto {
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: string;
}

export interface UpdateTaskParamsDto {
  id?: string;
}

export interface UpdateTaskBodyDto {
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: string;
}

export interface DeleteTaskVariablesDto {
  id?: string;
}
