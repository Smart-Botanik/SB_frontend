import React from "react";

import { Flex, Typography } from "antd";

import styles from "./NoteDescription.module.scss";

import { Separator } from "@/modules/Plants/Note/components";

interface INoteDescriptionProps {
  description?: string;
}

export const NoteDescription: React.FC<INoteDescriptionProps> = ({ description }) => {
  if (!description) {
    return null;
  }

  return (
    <Flex style={{ padding: "0.25rem 0.85rem" }} vertical>
      <Separator className={styles.separator} />
      <Typography.Paragraph
        style={{
          fontSize: "12px",
        }}
      >
        {description}
      </Typography.Paragraph>
    </Flex>
  );
};
