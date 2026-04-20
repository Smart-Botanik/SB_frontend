import React from "react";

import { Tag } from "antd";

import styles from "./NotesListTagFilter.module.scss";
import {
  ENotesListTagFilter,
  notesListTagFilterLabels,
  type TNotesListTagFilter,
} from "./notesListTagFilterConstants";


const ALL_FILTERS: TNotesListTagFilter[] = [
  ENotesListTagFilter.CHARACTERISTICS,
  ENotesListTagFilter.HUMIDITY_TEMPERATURE,
  ENotesListTagFilter.TECHNIQUES,
  ENotesListTagFilter.WATERINGS,
  ENotesListTagFilter.TEMP,
];

interface INotesListTagFilterProps {
  activeFilters: TNotesListTagFilter[];
  onChange: (active: TNotesListTagFilter[]) => void;
}

export const NotesListTagFilter: React.FC<INotesListTagFilterProps> = ({
  activeFilters,
  onChange,
}) => {
  const toggle = (id: TNotesListTagFilter) => {
    const set = new Set(activeFilters);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    onChange(Array.from(set));
  };

  return (
    <div className={styles.root}>
      <div className={styles.group}>
        <span className={styles.groupLabel}>Подсветка:</span>
        {ALL_FILTERS.map(id => (
          <Tag
            key={id}
            className={`${styles.filterTag} ${activeFilters.includes(id) ? styles.active : ""}`}
            onClick={() => toggle(id)}
          >
            {notesListTagFilterLabels[id]}
          </Tag>
        ))}
      </div>
    </div>
  );
};
