import { Form as AntdForm, Typography, Input } from "antd";
import { Field, type FieldProps } from "formik";

interface ITitleFieldProps {
  name: string;
}

export const TitleField: React.FC<ITitleFieldProps> = ({ name }) => {
  return (
    <AntdForm.Item
      label={<Typography.Text strong>Заголовок: </Typography.Text>}
      layout="vertical"
      style={{ marginBottom: "10px" }}
    >
      <Field name={name}>
        {({ field, form }: FieldProps) => {
          return (
            <Input
              size="small"
              placeholder="Введите заголовок"
              value={field.value}
              onChange={e => form.setFieldValue(field.name, e.target.value)}
            />
          );
        }}
      </Field>
    </AntdForm.Item>
  );
};
