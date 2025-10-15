import React from 'react';

import { Link } from 'react-router-dom';

import { Typography } from 'antd';
import classNames from 'classnames';

import styles from './InfoItem.module.scss';

interface IInfoItemProps {
  icon: string;
  title: string;
  titleLink?: string;
  subTitle: string;
  subTitleLink?: string;
  labelText?: string;
  labelColor?: 'red' | 'green' | 'gray';
  infoLabelText?: string;
}

export const InfoItem: React.FC<IInfoItemProps> = ({
  icon,
  title,
  titleLink,
  subTitle,
  subTitleLink,
  labelText = '',
  labelColor,
  infoLabelText = '',
}) => {
  return (
    <div className={styles.root}>
      <div className={styles.iconContainer}>
        {!titleLink && (
          <img src={icon} className={styles.icon} alt={`Breader ${title}`} />
        )}
        {titleLink && (
          <Link to={titleLink}>
            <img src={icon} className={styles.icon} alt={`Breader ${title}`} />
          </Link>
        )}
      </div>
      <div className={styles.info}>
        <div className={styles.titleTextContainer}>
          {!titleLink && (
            <Typography.Text
              className={classNames(styles.text, styles.titleText)}
              ellipsis
            >
              {title}
            </Typography.Text>
          )}
          {titleLink && (
            <Link to={titleLink}>
              <Typography.Text
                className={classNames(styles.text, styles.titleText)}
                ellipsis
              >
                {title}
              </Typography.Text>
            </Link>
          )}
        </div>

        <div className={styles.titleTextContainer}></div>
        {subTitleLink && (
          <Link to={subTitleLink}>
            <Typography.Text
              className={classNames(styles.text, styles.subTitleText)}
              ellipsis
            >
              {subTitle}
            </Typography.Text>
          </Link>
        )}
        {!subTitleLink && (
          <Typography.Text
            className={classNames(styles.text, styles.subTitleText)}
            ellipsis
          >
            {subTitle}
          </Typography.Text>
        )}
      </div>
      {labelColor && (
        <div
          className={classNames(styles.labelTextContainer, {
            [styles.labelTextContainer_green]: labelColor === 'green',
            [styles.labelTextContainer_red]: labelColor === 'red',
          })}
        >
          {labelText}
        </div>
      )}
      {infoLabelText && (
        <div className={styles.labelTextContainer}>{infoLabelText}</div>
      )}
    </div>
  );
};
