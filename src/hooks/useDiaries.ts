// import { useEffect } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";

// import { useUser } from "../../users/hooks";
import { useGetDiariesPreviewsQuery } from "@/api";
// import { useDispatch } from "../../common/stores";
// import { useDispatch } from "./useDispatch";

// import type { IStoreState } from "@/interfaces";
// import { ELoadingState } from "../../../interfaces/ILoading";
// import { ELoadingState } from "@/enums/ELoadingState";

export const useDiaries = () => {
  // const { getUserState } = useUser();
  // const { id } = getUserState();
  // const dispatch = useDispatch();
  // const { useLazyReadPlantsQuery } =
  const {
    data: diaries,
    isLoading,
    isSuccess,
  } = useGetDiariesPreviewsQuery("");

  // plants.data

  // useLazyReadPlantsQuery({})

  // const plants = useSelector((state: IStoreState) => state.plants.items);
  // const isLoading = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.loadingPlants.status === ELoadingState.PENDING,
  // );
  // const isLoaded = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.loadingPlants.status === ELoadingState.SUCCEEDED,
  // );

  // useEffect(() => {
  //   if (id) {
  //     // dispatch(fetchUserPlants(id));
  //   }
  // }, [dispatch, id]);fpla

  console.log("diaries", diaries);

  return {
    diaries,
    isLoading,
    isLoaded: isSuccess,
  };
};
