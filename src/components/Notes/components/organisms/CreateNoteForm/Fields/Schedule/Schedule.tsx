import { NoteField } from "../NoteField";

import ScheduleIcon from "@/assets/diarySetup/schedule.svg?react";

export const Schedule: React.FC = () => {
  return (
    <NoteField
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
