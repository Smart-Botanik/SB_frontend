import React from "react";

import { Tag } from "antd";

import styles from "./CharacteristicTags.module.scss";

interface IHeightTagProps {
  value: number;
}

export const HeightTag: React.FC<IHeightTagProps> = ({ value }) => (
  <Tag className={styles.heightTag}>Рост: {value}</Tag>
);
