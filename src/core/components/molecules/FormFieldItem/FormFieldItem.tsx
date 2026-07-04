import React from "react";
import { Form, type FormItemProps } from "antd";

export const FormFieldItem = (props: FormItemProps) => {
  return <Form.Item {...props} />;
};
