import api from "../../api/apiService";

export const fetchStock = async ({ date, staffId, status, supplierId }) => {
  const res = await api.get("/stock", {
    params: {
      date,
      staffId,
      status,
      supplierId,
    },
  });
  return res.data;
};

export const addStock = async (stockData) => {
  const res = await api.post("/stock", stockData);
  return res.data;
};

export const updateStock = async (stockId, updatedData) => {
  const res = await api.put(`/stock/${stockId}`, updatedData);
  return res.data;
};

export const deleteStock = async (stockId) => {
  const res = await api.delete(`/stock/${stockId}`);
  return res.data;
};