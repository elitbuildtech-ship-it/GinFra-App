import { checkIn, checkOut, listAttendance } from "../services/attendanceService";
import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";

export const listAttendanceController = asyncHandler(async (req, res) => {
  const attendance = await listAttendance(req.query.date as string | undefined, req.query.user_id as string | undefined);
  return successResponse(res, attendance);
});

export const checkInController = asyncHandler(async (req, res) => {
  const userId = req.body.user_id ? Number(req.body.user_id) : req.user?.id;
  const record = await checkIn(userId as number);
  return successResponse(res, record, "Checked in successfully", 201);
});

export const checkOutController = asyncHandler(async (req, res) => {
  const userId = req.body.user_id ? Number(req.body.user_id) : req.user?.id;
  const record = await checkOut(userId as number);
  return successResponse(res, record, "Checked out successfully");
});
