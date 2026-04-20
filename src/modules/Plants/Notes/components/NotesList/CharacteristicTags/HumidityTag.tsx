import React from "react";

import { Tag } from "antd";

import styles from "./CharacteristicTags.module.scss";

interface IHumidityTagProps {
  value: number;
}

export const HumidityTag: React.FC<IHumidityTagProps> = ({ value }) => (
  <Tag className={styles.humidityTag}>Влажность: {value}%</Tag>
);
