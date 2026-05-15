export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type Pagination = {
  limit: number;
  offset: number;
};
