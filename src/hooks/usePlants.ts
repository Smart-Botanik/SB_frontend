import { useEffect } from "react";
import { useSelector } from "react-redux";

import { useUser } from "../../users/hooks";
import { useReadPlantsQuery } from "../api/plantsApi";
import { useDispatch } from "../../common/stores";

import { IStoreState } from "../../../interfaces/IStore";
// import { ELoadingState } from "../../../interfaces/ILoading";
import { ELoadingState } from "@/enums/ELoadingState";

export const usePlants = () => {
  const { getUserState } = useUser();
  const { id } = getUserState();
  // const dispatch = useDispatch();
  // const { useLazyReadPlantsQuery } =
  const { data: plants, isLoading, isSuccess } = useReadPlantsQuery(id);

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
  // }, [dispatch, id]);

  return {
    plants,
    isLoading,
    isLoaded: isSuccess,
  };
};
