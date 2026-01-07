import classNames from "classnames";

import styles from "./SetupItem.module.scss";

interface ISetupItemProps {
  title: string;
  description: string;
  iconSrc: string;

  size?: "sm" | "lg";
  controller?: React.ReactElement;
}

export const SetupItem: React.FC<ISetupItemProps> = ({
  controller,
  description,
  iconSrc,
  size,
  title,
}) => {
  return (
    <div className={styles.root}>
      <div
        className={classNames(styles.icon, {
          [styles.icon_size_sm]: size === "sm",
          [styles.icon_size_lg]: size === "lg",
        })}
      >
        <img src={iconSrc} alt={`${description}`} />
      </div>
      <div className={styles.main}>
        <div className={styles.titleContainer}>
          <div
            className={classNames(styles.title, {
              [styles.title_size_sm]: size === "sm",
              [styles.title_size_lg]: size === "lg",
            })}
          >
            {title}
          </div>
          <div className={styles.contoller}>{controller}</div>
        </div>
        <div
          className={classNames(styles.description, {
            [styles.description_size_sm]: size === "sm",
            [styles.description_size_lg]: size === "lg",
          })}
        >
          {description}
        </div>
      </div>
    </div>
  );
};
