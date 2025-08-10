import { authTransport } from "@/api";

import {
  buildUpDeletePlantApiUrl,
  buildUpExportPlantApiUrl,
  buildUpPlantIdApiUrl,
  buildUpUpdatePlantApiUrl,
} from "@/utils";
import { CREATE_PLANT_API_URL, PLANTS_API_URL } from "@/urls";

import type { IPlantsService, IPlant, ICreatePlantDto } from "@/interfaces";

export const plantsService: IPlantsService = {
  readPlant: (plantId = "") =>
    authTransport.get<IPlant>(buildUpPlantIdApiUrl(plantId)).then((plant) => ({
      ...plant,
      id: plant.id + "",
      notes: plant.notes.map((note) => ({
        ...note,
        id: note.id + "",
      })),
    })),
  readPlants: () =>
    authTransport.get<IPlant[]>(PLANTS_API_URL).then((plants) =>
      plants.map((plant) => ({
        ...plant,
        id: plant.id + "",
        notes:
          plant.notes?.map((note) => ({ ...note, id: note.id + "" })) || [],
      }))
    ),
  createPlant: (createPlantDto: ICreatePlantDto) =>
    authTransport
      .put<IPlant>(CREATE_PLANT_API_URL, createPlantDto)
      .then((plant) => ({ ...plant, id: plant.id + "" })),
  updatePlant: (plant: IPlant) =>
    authTransport
      .patch<IPlant>(buildUpUpdatePlantApiUrl(plant.id), plant)
      .then((plant) => ({ ...plant, id: plant.id + "" })),
  deletePlant: (plantId = "") =>
    authTransport.delete(buildUpDeletePlantApiUrl(plantId)),
  exportPlant: (plantId = "") =>
    authTransport.get(buildUpExportPlantApiUrl(plantId)).then((res) => {
      const image = new Image();
      image.src = "data:image/png;base64," + res;
      document.body.appendChild(image);

      // const imageObjectURL = URL.createObjectURL(res);
      // try {
      //   const imageBase64 = URL.createObjectURL(res);

      //   console.log('imageBase64', imageBase64);
      // } catch (e) {
      //   console.error(e);
      // }

      // const image = document.createElement('img');
      // image.className = 'test-image';
      // image.src = imageObjectURL;

      // const container = document.getElementById('root');

      // console.log('container', container);
      // container?.append(image);

      // return res.blob();
    }),
};
