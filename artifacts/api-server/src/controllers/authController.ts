import { register, login } from "../services/authService";
import { asyncHandler } from "../utils/asyncHandler";
import { createdResponse, successResponse } from "../utils/apiResponse";

export const registerController = asyncHandler(async (req, res) => {
  const data = await register(req.body);
  return createdResponse(res, data, "User registered successfully");
});

export const loginController = asyncHandler(async (req, res) => {
  const data = await login(req.body);
  return successResponse(res, data, "Logged in successfully");
});
