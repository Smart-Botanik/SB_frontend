import React, { type PropsWithChildren } from "react";
import classNames from "classnames";

import styles from "./Separator.module.scss";

interface ISeparatorProps extends PropsWithChildren {
  icon?: React.ReactElement;
  className?: string;
}

export const Separator: React.FC<ISeparatorProps> = ({
  className = "",
  icon,
  children,
}) => {
  return (
    <div className={classNames(styles.root, className)}>
      {children && (
        <div className={styles.textWrapper}>
          <span className={classNames(styles.text, icon && styles.text_icon)}>
            {icon && <div className={styles.icon}>{icon}</div>}
            <span>{children}</span>
          </span>
        </div>
      )}
    </div>
  );
};
