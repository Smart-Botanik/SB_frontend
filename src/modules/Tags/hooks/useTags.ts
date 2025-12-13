import { useGetTagsQuery } from "@/core/api";

export const useTags = () => {
  const { data: tags, isLoading, isSuccess } = useGetTagsQuery();

  return {
    tags: tags ?? [],
    isLoading,
    isSuccess,
  };
};
