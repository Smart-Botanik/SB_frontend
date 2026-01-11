import React from "react";

import { Flex, Image } from "antd";

import { Separator } from "@/modules/Plants/Note/components";

import styles from "./NotePoster.module.scss";

interface INotePosterProps {
  posterUrl?: string;
}

export const NotePoster: React.FC<INotePosterProps> = ({ posterUrl }) => {
  if (!posterUrl) {
    return null;
  }

  return (
    <Flex justify="center">
      <Separator className={styles.separator} />
      <Image
        width={180}
        src={posterUrl}
        onClick={e => {
          e.stopPropagation();
        }}
      />
    </Flex>
  );
};
