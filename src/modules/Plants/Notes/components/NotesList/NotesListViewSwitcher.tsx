import React from "react";

import {
  BarChartOutlined,
  OrderedListOutlined,
  ReadOutlined,
  TableOutlined,
} from "@ant-design/icons";
import { Flex, Radio } from "antd";

import { ENotesListView, notesListViewLabels, type TNotesListView } from "./constants";

import styles from "./NotesListViewSwitcher.module.scss";

interface INotesListViewSwitcherProps {
  value: TNotesListView;
  onChange: (view: TNotesListView) => void;
}

const viewOptions: {
  value: TNotesListView;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: ENotesListView.TAG_TABLE,
    label: notesListViewLabels[ENotesListView.TAG_TABLE],
    icon: <ReadOutlined />,
  },
  {
    value: ENotesListView.DEFAULT,
    label: notesListViewLabels[ENotesListView.DEFAULT],
    icon: <OrderedListOutlined />,
  },
  {
    value: ENotesListView.EXTENDED_TABLE,
    label: notesListViewLabels[ENotesListView.EXTENDED_TABLE],
    icon: <TableOutlined />,
  },
  {
    value: ENotesListView.WATERINGS_TABLE,
    label: notesListViewLabels[ENotesListView.WATERINGS_TABLE],
    icon: <BarChartOutlined />,
  },
];

export const NotesListViewSwitcher: React.FC<INotesListViewSwitcherProps> = ({
  value,
  onChange,
}) => (
  <Radio.Group
    value={value}
    onChange={e => onChange(e.target.value)}
    optionType="button"
    buttonStyle="solid"
    size="small"
    className={styles.radioGroup}
  >
    {viewOptions.map(opt => (
      <Radio.Button key={opt.value} value={opt.value} className={styles.radioButton}>
        <Flex align="center" gap={6}>
          <span className={styles.icon}>{opt.icon}</span>
          <span>{opt.label}</span>
        </Flex>
      </Radio.Button>
    ))}
  </Radio.Group>
);
