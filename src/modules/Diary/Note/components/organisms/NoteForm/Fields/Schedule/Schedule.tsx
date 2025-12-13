import { NoteField } from "../NoteField";

import ScheduleIcon from "@/assets/diarySetup/schedule.svg?react";



interface IScheduleProps {
  fieldName: string;
}

export const Schedule: React.FC<IScheduleProps> = ({ fieldName }) => {
  return (
    <NoteField
      fieldName={fieldName}
      placeholder="Дневное расписание"
      icon={<ScheduleIcon />}
      inputProps={{
        type: "number",
        max: 24,
        size: "small",
      }}
    />
  );
};
