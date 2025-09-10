import React from "react";
import { Button, Card, Flex, Typography } from "antd";
import { Field, type FieldProps } from "formik";

import { NutrientsTable } from "../NutrientsTable";

import type { INote } from "@/interfaces";

interface IWateringFieldProps {
  name: string;
}

export const WateringField: React.FC<IWateringFieldProps> = ({ name }) => {
  return (
    <Card
      size="small"
      title={<Typography.Title level={5}>Полив</Typography.Title>}
    >
      <Field name={name}>
        {({ field, form }: FieldProps<INote["status"]["watering"]>) => {
          return (
            <Flex vertical gap={24}>
              {field.value?.map((watering) => (
                <NutrientsTable key={watering.id} />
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
