import React from "react";
import { Button, Card, Flex, Typography } from "antd";
import { Field } from "formik";

import { NutrientsTable } from "../NutrientsTable";

interface INutrientsFieldProps {
  name: string;
}

export const NutrientsField: React.FC<INutrientsFieldProps> = ({ name }) => {
  return (
    <Card
      size="small"
      title={<Typography.Title level={5}>Полив</Typography.Title>}
    >
      <Field name={name}>
        {({ field, form }) => {
          // console.log("field", field);

          // return <NutrientsTable />;

          return (
            <Flex vertical gap={24}>
              {field.value.map((nutrient) => (
                <NutrientsTable key={nutrient.id} />
              ))}

              <div>
                <Button
                  block
                  size="small"
                  onClick={() =>
                    form.setFieldValue(field.name, [...field.value, {}])
                  }
                >
                  Добавить полив
                </Button>
              </div>
            </Flex>
          );
        }}
      </Field>
    </Card>
  );
};
