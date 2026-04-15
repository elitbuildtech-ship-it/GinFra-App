import { createClient, listClients } from "../services/clientService";
import { asyncHandler } from "../utils/asyncHandler";
import { createdResponse, successResponse } from "../utils/apiResponse";
import { getPagination, paginationMeta } from "../utils/pagination";

export const listClientsController = asyncHandler(async (req, res) => {
  const pagination = getPagination(req.query);
  const { rows, total } = await listClients(req.query.search as string | undefined, pagination);
  return successResponse(res, rows, "Success", 200, paginationMeta(pagination.page, pagination.limit, total));
});

export const createClientController = asyncHandler(async (req, res) => {
  const client = await createClient(req.body);
  return createdResponse(res, client, "Client created successfully");
});
