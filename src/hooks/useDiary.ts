import { useParams } from "react-router-dom";

import { useReadDiaryQuery } from "../api/diariesApi";

export const useDiary = () => {
  // const dispatch = useDispatch();
  const { diaryId, noteId } = useParams();
  const { data: diary, isLoading } = useReadDiaryQuery({ diaryId });

  // const isCreating = useSelector(
  //   (state: IStoreState) =>
  //     state.commonTags.creating.status === ELoadingState.PENDING
  // );
  // const isLoading = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.loadingPlant.status === ELoadingState.PENDING
  // );
  // const isUpdating = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.updatingPlant.status === ELoadingState.PENDING
  // );
  // const isNoteUpdating = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.updatingNote.status === ELoadingState.PENDING
  // );
  // const isNoteCreating = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.creatingNote.status === ELoadingState.PENDING
  // );
  // const isLoaded = useSelector(
  //   (state: IStoreState) =>
  //     state.plants.loadingPlant.status === ELoadingState.SUCCEEDED ||
  //     state.plants.loadingPlant.status === ELoadingState.FAILED
  // );

  // const plant = useSelector((state: IStoreState) =>
  //   state.plants.items.find((item) => item.id === plantId)
  // );
  // const choosenNote = plant?.notes?.find((note) => note.id === noteId);

  // const createNote = useCallback(
  //   (noteForm: INoteForm) => {
  //     dispatch(addNote({ noteForm, plantId: plantId || "" }));
  //   },
  //   [plantId, dispatch]
  // );
  // const editPlant = useCallback(
  //   (plant: IPlant) => {
  //     dispatch(updatePlant({ plant }));
  //   },
  //   [dispatch]
  // );
  // const exportPlant = useCallback(() => {
  //   dispatch(exportPlantThunk({ plantId: plantId || "" }));

  // const filename = plant?.title ? plant.title + '.json' : 'plant.json';
  // const jsonStr = JSON.stringify(plant);

  // const element = document.createElement('a');
  // element.setAttribute(
  //   'href',
  //   'data:text/json;charset=utf-8,' + encodeURIComponent(jsonStr),
  // );
  // element.setAttribute('download', filename);
  // element.style.display = 'none';
  // document.body.appendChild(element);

  // element.click();

  // document.body.removeChild(element);
  // }, [dispatch, plantId]);

  // const editNote = useCallback(
  //   (noteData: INote) => {
  //     dispatch(
  //       updateNote({
  //         plantId: plantId || "",
  //         noteData,
  //       })
  //     );
  //   },
  //   [dispatch, plantId]
  // );

  // useEffect(() => {
  //   if (!plant && plantId && !isLoading && !isLoaded) {
  //     dispatch(
  //       readPlant({
  //         plantId,
  //       })
  //     );
  //   }
  // }, [plant, plantId, isLoading, isLoaded, dispatch]);

  return {
    diaryId,
    diary,
    isLoading,
    // isUpdating,
    // isNoteUpdating,
    // isCreating,
    // isNoteCreating,
    // choosenNote,

    // exportPlant,
    // createNote,
    // updatePlant: editPlant,
    // updateNote: editNote,
  };
};
