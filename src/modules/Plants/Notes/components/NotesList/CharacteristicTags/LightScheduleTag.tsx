import React from "react";

import { Tag } from "antd";

import styles from "./CharacteristicTags.module.scss";

interface ILightScheduleTagProps {
  value: number;
}

export const LightScheduleTag: React.FC<ILightScheduleTagProps> = ({ value }) => (
  <Tag className={styles.lightTag}>Свет: {value}ч</Tag>
);
