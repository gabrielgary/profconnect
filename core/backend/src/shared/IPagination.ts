export interface IPagination {
  limit?: number;
  sortby?: string;
  offset?: number;
  orderBy?: 'ASC' | 'DESC';
}
