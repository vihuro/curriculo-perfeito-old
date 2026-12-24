export interface ReturnDefaultProps<T> {
  success: boolean;
  totalPages: number;
  totalItems: number;
  currentPage: number;
  maxPerPage: number;
  dataResult: T[];
  errors: string[];
}
