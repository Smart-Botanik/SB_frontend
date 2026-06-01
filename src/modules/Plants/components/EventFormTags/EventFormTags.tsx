import React from "react";

import { observer } from "mobx-react-lite";
import { Divider, Flex, Tag } from "antd";

import styles from "./EventFormTags.module.scss";

import { useTagsByCategory, type TTagCategory } from "@/core/hooks";

import type { ITag } from "@/interfaces";


export type TReactiveTagColor = "blue" | "purple";

interface IReactiveTagProps {
  label: string;
  active: boolean;
  activeColor?: TReactiveTagColor;
}

const ReactiveTag: React.FC<IReactiveTagProps> = ({
  label,
  active,
  activeColor = "blue",
}) => {
  const color = active
    ? activeColor === "purple"
      ? "purple"
      : "blue"
    : "default";

  return <Tag color={color}>{label}</Tag>;
};

const TagsDivider: React.FC = () => (
  <div className={styles.dividerWrap}>
    <Divider type="vertical" dashed />
  </div>
);

interface IStaticTagsProps {
  category: TTagCategory;
  value: string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
  /** Показывать вертикальный разделитель слева (когда перед статическими тегами есть реактивные). */
  showDivider?: boolean;
}

const StaticTags: React.FC<IStaticTagsProps> = observer(function StaticTags({
  category,
  value,
  onChange,
  disabled,
  showDivider = false,
}) {
  const { data: tags = [] as ITag[] } = useTagsByCategory(category);

  if (tags.length === 0) return null;

  const toggle = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter(t => t !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <>
      {showDivider && <TagsDivider />}
      {tags.map((tag: ITag) => (
        <Tag
          key={tag.id}
          color={value.includes(tag.id) ? "blue" : "default"}
          style={disabled ? { pointerEvents: "none", opacity: 0.6 } : undefined}
          onClick={() => !disabled && toggle(tag.id)}
        >
          {tag.name}
        </Tag>
      ))}
    </>
  );
});

interface IEventFormTagsProps {
  children: React.ReactNode;
}

const EventFormTagsRoot: React.FC<IEventFormTagsProps> = ({ children }) => (
  <Flex className={styles.root} gap={8} wrap align="center">
    {children}
  </Flex>
);

export const EventFormTags = Object.assign(EventFormTagsRoot, {
  ReactiveTag,
  Divider: TagsDivider,
  Static: StaticTags,
});
