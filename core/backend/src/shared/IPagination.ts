export interface IPagination<SortByType, OrderByType> {
  limit?: number;
  sortby?: SortByType;
  offset?: number;
  orderBy?: OrderByType;
}
