import { createExpense, listExpenses, updateExpenseStatus } from "../services/expenseService";
import { asyncHandler } from "../utils/asyncHandler";
import { createdResponse, successResponse } from "../utils/apiResponse";

export const listExpensesController = asyncHandler(async (req, res) => {
  const expenses = await listExpenses(req.query.status as string | undefined);
  return successResponse(res, expenses);
});

export const createExpenseController = asyncHandler(async (req, res) => {
  const expense = await createExpense(req.body);
  return createdResponse(res, expense, "Expense submitted successfully");
});

export const updateExpenseController = asyncHandler(async (req, res) => {
  const expense = await updateExpenseStatus(Number(req.params.id), req.body.status);
  return successResponse(res, expense, "Expense status updated successfully");
});
