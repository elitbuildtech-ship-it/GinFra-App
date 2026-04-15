export interface PaginationOptions {
  page: number;
  limit: number;
  offset: number;
}

export function getPagination(query: Record<string, unknown>): PaginationOptions {
  const page = Math.max(Number(query.page ?? 1), 1);
  const limit = Math.min(Math.max(Number(query.limit ?? 10), 1), 100);
  return {
    page,
    limit,
    offset: (page - 1) * limit,
  };
}

export function paginationMeta(page: number, limit: number, total: number) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}
