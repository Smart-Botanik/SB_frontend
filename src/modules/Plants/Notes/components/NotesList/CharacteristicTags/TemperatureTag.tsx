import React from "react";

import { Tag } from "antd";

import styles from "./CharacteristicTags.module.scss";

import type { ITemperatureRecord } from "@/interfaces/Records";

interface ITemperatureTagProps {
  value: ITemperatureRecord;
}

export const TemperatureTag: React.FC<ITemperatureTagProps> = ({ value }) => (
  <Tag className={styles.temperatureTag}>
    Температура: {value.value}
    {value.unit ?? "°C"}
  </Tag>
);
