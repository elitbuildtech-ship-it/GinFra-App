import { createSiteVisit, listSiteVisits } from "../services/siteVisitService";
import { asyncHandler } from "../utils/asyncHandler";
import { createdResponse, successResponse } from "../utils/apiResponse";

export const listSiteVisitsController = asyncHandler(async (_req, res) => {
  const visits = await listSiteVisits();
  return successResponse(res, visits);
});

export const createSiteVisitController = asyncHandler(async (req, res) => {
  const visit = await createSiteVisit(req.body);
  return createdResponse(res, visit, "Site visit created successfully");
});
