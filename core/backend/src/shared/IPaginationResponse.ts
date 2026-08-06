import { IPagination } from './IPagination';

export interface IPaginationResponse<
  DataType,
  SortByType,
  OrderByType,
> extends Required<IPagination<SortByType, OrderByType>> {
  data: DataType;
  total: number;
}
