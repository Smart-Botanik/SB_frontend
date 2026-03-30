import React, { useState } from "react";

import { PlusOutlined } from "@ant-design/icons";
import { Flex, Pagination } from "antd";

import { useNotes } from "../../hooks";


import { ENotesListView, type TNotesListView } from "./constants";
import { NotesListDefault } from "./NotesListDefault";
import { NotesListExtendedTable } from "./NotesListExtendedTable";
import {
  NotesListTagFilter,
  type TNotesListTagFilter,
} from "./NotesListTagFilter";
import { NotesListTagTable } from "./NotesListTagTable";
import { NotesListViewSwitcher } from "./NotesListViewSwitcher";
import { NotesListWateringsTable } from "./NotesListWateringsTable";

import { DashedButton } from "@/core/components/molecules";

interface INotesListProps {
  plantId?: string;
  onAdd?: () => void;
}

export const NotesList: React.FC<INotesListProps> = ({ plantId = "", onAdd }) => {
  const [view, setView] = useState<TNotesListView>(ENotesListView.DEFAULT);
  const [tagFilters, setTagFilters] = useState<TNotesListTagFilter[]>([]);
  const { notes, isLoading, pagination, setPage } = useNotes(plantId);

  const renderContent = () => {
    switch (view) {
      case ENotesListView.TAG_TABLE:
        return (
          <>
            <NotesListTagFilter
              activeFilters={tagFilters}
              onChange={setTagFilters}
            />
            <NotesListTagTable notes={notes} activeFilters={tagFilters} />
          </>
        );
      case ENotesListView.DEFAULT:
        return <NotesListDefault notes={notes} />;
      case ENotesListView.EXTENDED_TABLE:
        return <NotesListExtendedTable notes={notes} />;
      case ENotesListView.WATERINGS_TABLE:
        return <NotesListWateringsTable notes={notes} />;
      default:
        return <NotesListDefault notes={notes} />;
    }
  };

  return (
    <Flex vertical gap={10}>
      {isLoading && "isLoading"}
      <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
        <NotesListViewSwitcher value={view} onChange={setView} />
        <DashedButton id="add-note-button" icon={<PlusOutlined />} onClick={onAdd}>
          Добавить новую запись
        </DashedButton>
      </Flex>
      {renderContent()}
      <Flex justify="end">
        <Pagination
          size="small"
          current={pagination?.page}
          total={pagination?.total}
          onChange={setPage}
        />
      </Flex>
    </Flex>
  );
};
