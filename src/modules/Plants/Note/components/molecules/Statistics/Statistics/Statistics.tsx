import React, { useState } from "react";

import { Flex, Modal } from "antd";

import { NoteDescription } from "../NoteDescription";
import { NoteHeader } from "../NoteHeader";
import { NoteStatisticsSection } from "../NoteStatisticsSection";
import { NoteTagsSection } from "../NoteTagsSection";
import { NoteTechniquesSection } from "../NoteTechniquesSection";
import { NoteWateringSection } from "../NoteWateringSection";

import { NotePhotosGrid } from "./NotePhotosGrid";

import type { INote } from "@/interfaces";

import { useDeleteNoteMutation } from "@/core/api";

// @todo

interface IStatisticsProps {
  activeNote: INote;
}

export const Statistics: React.FC<IStatisticsProps> = ({ activeNote }) => {
  const plantId = activeNote.plant.id;
  const [deleteNote, { isLoading: isDeleting }] = useDeleteNoteMutation();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteNote({ noteId: activeNote.id, plantId }).unwrap();
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  return (
    <Flex vertical>
      <Modal
        title="Удалить запись"
        open={isDeleteModalOpen}
        onOk={handleDelete}
        confirmLoading={isDeleting}
        onCancel={() => setIsDeleteModalOpen(false)}
        okText="Удалить"
        cancelText="Отмена"
        okButtonProps={{ danger: true }}
      >
        <p>Вы уверены, что хотите удалить эту запись?</p>
      </Modal>

      <NoteHeader note={activeNote} onDelete={() => setIsDeleteModalOpen(true)} />
      <NotePhotosGrid photos={activeNote.photos} />
      <NoteDescription description={activeNote.description} />
      <NoteStatisticsSection note={activeNote} />
      <NoteWateringSection watering={activeNote.watering} />
      <NoteTechniquesSection techniques={activeNote.techniques} />
      <NoteTagsSection tags={activeNote.tags} />
    </Flex>
  );
};
