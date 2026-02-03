import { Input } from "antd";
import { useField, useFormikContext } from "formik";

interface ITitleFieldProps {
  disabled?: boolean;
  name: string;
}

export const TitleField: React.FC<ITitleFieldProps> = ({ name, disabled }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <Input
      id="note-title-input"
      disabled={isSubmitting || disabled}
      size="middle"
      placeholder="Введите заголовок"
      value={field.value}
      onChange={e => setFieldValue(field.name, e.target.value)}
    />
  );
};
