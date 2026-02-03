import { NoteField } from "../NoteField";

import ScheduleIcon from "@/assets/diarySetup/schedule.svg?react";

interface IScheduleProps {
  fieldName: string;
  disabled?: boolean;
}

export const Schedule: React.FC<IScheduleProps> = ({ fieldName, disabled }) => {
  return (
    <NoteField
      fieldName={fieldName}
      inputId="lightSchedule"
      placeholder="Дневное расписание"
      icon={<ScheduleIcon />}
      inputProps={{
        type: "number",
        max: 24,
        size: "middle",
      }}
      disabled={disabled}
    />
  );
};
