import React, { type PropsWithChildren } from "react";

import { Typography } from "antd";

import styles from "./StatisticItem.module.scss";

interface IStatisticItemProps extends PropsWithChildren {
  icon: React.ReactElement;
}

export const StatisticItem: React.FC<IStatisticItemProps> = ({
  icon,
  children,
}) => {
  return (
    <div className={styles.root}>
      {icon}
      <Typography.Text>{children}</Typography.Text>
    </div>
  );
};
