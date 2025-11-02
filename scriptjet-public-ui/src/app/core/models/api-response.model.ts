export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export interface ApiResult<T> {
  status: number;
  message: string;
  data: T;
}