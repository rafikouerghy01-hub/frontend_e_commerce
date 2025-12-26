import axiosInstance from "./axiosInstance";

export const uploadPaymentProof = async (orderId: string, file: File) => {
  const formData = new FormData();
  formData.append("paymentProof", file);

  const res = await axiosInstance.post(`/payments/upload/${orderId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};
