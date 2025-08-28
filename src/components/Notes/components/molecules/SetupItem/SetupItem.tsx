import styles from "./SetupItem.module.scss";

interface ISetupItemProps {
  title: string;
  description: string;
  iconSrc: string;
  controller?: React.ReactElement;
}

export const SetupItem: React.FC<ISetupItemProps> = ({
  iconSrc,
  title,
  description,
  controller,
}) => {
  return (
    <div className={styles.root}>
      <div className={styles.icon}>
        <img src={iconSrc} alt={`${description}`} />
      </div>
      <div className={styles.main}>
        <div className={styles.titleContainer}>
          <div className={styles.title}>{title}</div>
          {controller && <div className={styles.contoller}>{controller}</div>}
        </div>
        <div className={styles.description}>{description}</div>
      </div>
    </div>
  );
};
