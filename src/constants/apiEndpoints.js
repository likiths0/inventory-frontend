// src/constants/apiEndpoints.js
export const API_BASE_URL = "http://localhost:8080/api";
export const INVENTORY_ENDPOINTS = {
  AVAILABLE: `${API_BASE_URL}/inward/available`,
  DEDUCT: `${API_BASE_URL}/inventory-operations/deduct`
};
export const CHALLAN_ENDPOINTS = {
  CREATE: `${API_BASE_URL}/delivery-challans`,
  SAVE_DRAFT: `${API_BASE_URL}/delivery-challans/save-draft`,
  CHECK_EXISTS: `${API_BASE_URL}/delivery-challans/exists`
};