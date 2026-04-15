import { getUserById, listUsers } from "../services/userService";
import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";

export const listUsersController = asyncHandler(async (_req, res) => {
  const users = await listUsers();
  return successResponse(res, users);
});

export const getUserController = asyncHandler(async (req, res) => {
  const user = await getUserById(Number(req.params.id));
  return successResponse(res, user);
});
