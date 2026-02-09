import React from "react";

import { Link } from "react-router-dom";

import { Typography } from "antd";
import classNames from "classnames";

import styles from "./InfoItem.module.scss";

interface IInfoItemProps {
  icon?: string;
  title?: string;
  titleLink?: string;
  subTitle?: string;
  subTitleLink?: string;
  labelText?: string;
  labelColor?: "red" | "green" | "gray";
  infoLabelText?: React.ReactNode;

  iconSlot?: React.ReactNode;
  titleSlot?: React.ReactNode;
  subTitleSlot?: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const InfoItem: React.FC<IInfoItemProps> = ({
  icon,
  title,
  titleLink,
  subTitle,
  subTitleLink,
  labelText = "",
  labelColor,
  infoLabelText = "",

  iconSlot,
  titleSlot,
  subTitleSlot,
  onClick,
  style,
}) => {
  return (
    <div className={styles.root} onClick={onClick} style={style}>
      <div className={styles.iconContainer}>
        {!iconSlot && !titleLink && (
          <img src={icon} className={styles.icon} alt={`Breader ${title}`} />
        )}
        {!iconSlot && titleLink && (
          <Link to={titleLink}>
            <img src={icon} className={styles.icon} alt={`Breader ${title}`} />
          </Link>
        )}
        {iconSlot && iconSlot}
      </div>
      <div className={styles.info}>
        <div className={styles.titleTextContainer}>
          {!titleSlot && !titleLink && (
            <Typography.Text className={classNames(styles.text, styles.titleText)} ellipsis>
              {title}
            </Typography.Text>
          )}
          {!titleSlot && titleLink && (
            <Link to={titleLink}>
              <Typography.Text className={classNames(styles.text, styles.titleText)} ellipsis>
                {title}
              </Typography.Text>
            </Link>
          )}
          {titleSlot && titleSlot}
        </div>

        <div className={styles.titleTextContainer}>
          {subTitleSlot && subTitleLink && (
            <Link to={subTitleLink}>
              <Typography.Text className={classNames(styles.text, styles.subTitleText)} ellipsis>
                {subTitle}
              </Typography.Text>
            </Link>
          )}
          {!subTitleSlot && !subTitleLink && (
            <Typography.Text className={classNames(styles.text, styles.subTitleText)} ellipsis>
              {subTitle}
            </Typography.Text>
          )}
        </div>

        {subTitleSlot && subTitleSlot}
      </div>
      {labelColor && (
        <div
          className={classNames(styles.labelTextContainer, {
            [styles.labelTextContainer_green]: labelColor === "green",
            [styles.labelTextContainer_red]: labelColor === "red",
          })}
        >
          {labelText}
        </div>
      )}
      {infoLabelText && <div className={styles.labelTextContainer}>{infoLabelText}</div>}
    </div>
  );
};
