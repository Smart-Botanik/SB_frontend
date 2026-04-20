import React from "react";

import { Flex } from "antd";

import styles from "./NoteTagsSection.module.scss";

import type { ITag } from "@/interfaces";

import { Tag } from "@/core/components/atoms";
import { Separator } from "@/modules/Plants/Note/components";



interface INoteTagsSectionProps {
  tags?: ITag[];
}

export const NoteTagsSection: React.FC<INoteTagsSectionProps> = ({ tags }) => {
  if (!tags?.length) {
    return null;
  }

  return (
    <div className={styles.techniques}>
      <Separator className={styles.separator}>Теги</Separator>
      <Flex wrap gap={12}>
        {tags.map((tag: ITag) => (
          <Tag checked key={tag.id} icon={tag.icon?.url ?? ""} name={tag.name} />
        ))}
      </Flex>
    </div>
  );
};
