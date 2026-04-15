import { createInventoryItem, listInventory } from "../services/inventoryService";
import { asyncHandler } from "../utils/asyncHandler";
import { createdResponse, successResponse } from "../utils/apiResponse";

export const listInventoryController = asyncHandler(async (req, res) => {
  const items = await listInventory(req.query.status as string | undefined);
  return successResponse(res, items);
});

export const createInventoryController = asyncHandler(async (req, res) => {
  const item = await createInventoryItem({
    ...req.body,
    added_by: req.body.added_by ?? req.user?.id,
  });
  return createdResponse(res, item, "Inventory item created successfully");
});
