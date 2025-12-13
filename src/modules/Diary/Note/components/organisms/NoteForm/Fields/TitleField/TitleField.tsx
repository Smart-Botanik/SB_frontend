import { Input } from "antd";
import { useField, useFormikContext } from "formik";

interface ITitleFieldProps {
  name: string;
}

export const TitleField: React.FC<ITitleFieldProps> = ({ name }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField(name);

  return (
    <Input
      disabled={isSubmitting}
      size="small"
      placeholder="Введите заголовок"
      value={field.value}
      onChange={e => setFieldValue(field.name, e.target.value)}
    />
  );
};
