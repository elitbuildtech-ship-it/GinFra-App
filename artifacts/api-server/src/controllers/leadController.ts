import { createLead, deleteLead, listLeads, updateLead } from "../services/leadService";
import { asyncHandler } from "../utils/asyncHandler";
import { createdResponse, successResponse } from "../utils/apiResponse";
import { getPagination, paginationMeta } from "../utils/pagination";

export const listLeadsController = asyncHandler(async (req, res) => {
  const pagination = getPagination(req.query);
  const { rows, total } = await listLeads(
    {
      status: req.query.status as string | undefined,
      search: req.query.search as string | undefined,
      assigned_to: req.query.assigned_to as string | undefined,
    },
    pagination,
  );
  return successResponse(res, rows, "Success", 200, paginationMeta(pagination.page, pagination.limit, total));
});

export const createLeadController = asyncHandler(async (req, res) => {
  const lead = await createLead(req.body);
  return createdResponse(res, lead, "Lead created successfully");
});

export const updateLeadController = asyncHandler(async (req, res) => {
  const lead = await updateLead(Number(req.params.id), req.body);
  return successResponse(res, lead, "Lead updated successfully");
});

export const deleteLeadController = asyncHandler(async (req, res) => {
  const data = await deleteLead(Number(req.params.id));
  return successResponse(res, data, "Lead deleted successfully");
});
