import type { INote, INoteForm } from "./INote";
import type { IPlant, ICreatePlantDto } from "./IPlant";

export interface IPlantsService {
  createPlant: (data: ICreatePlantDto) => Promise<IPlant>;
  readPlants: () => Promise<IPlant[]>;
  readPlant: (plantId?: string) => Promise<IPlant>;
  updatePlant: (data: IPlant) => Promise<IPlant>;
  deletePlant: (plantId?: string) => Promise<void>;
  exportPlant: (plantId: string) => Promise<void>;

  createNote: (plantId: string, noteData: INoteForm) => Promise<INote>;
  updateNote: (plantId: string, noteData: INote) => Promise<INote>;
  deleteNote: (plantId: string, noteId: string) => Promise<void>;
}
