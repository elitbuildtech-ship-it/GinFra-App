import { getDashboardActivity, getDashboardStats } from "../services/dashboardService";
import { successResponse } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

export const dashboardStatsController = asyncHandler(async (_req, res) => {
  return successResponse(res, await getDashboardStats());
});

export const dashboardActivityController = asyncHandler(async (_req, res) => {
  return successResponse(res, await getDashboardActivity());
});