import { useGetProductPreviewQuery } from "@/core/api";

export const useProductPreview = (productId: string) => {
  const { data, isLoading, isError } = useGetProductPreviewQuery(productId);

  return {
    preview: data?.data.product,
    isLoading,
    isError,
  };
};
