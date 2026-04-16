import React, { useState } from "react";

import * as growingContracts from "@growing/contracts";
import { skipToken } from "@reduxjs/toolkit/query";
import { App, Button, Input, Space, Tag, Typography } from "antd";
import { Field, Form, Formik, type FieldProps } from "formik";

import { parseEventPayloadJson } from "./parseEventPayloadJson";

import {
  normalizeActionPath,
  useCreateNestPlantEventMutation,
  useGetActionPathRegistryQuery,
} from "@/core/api";

const { TextArea } = Input;

type FormValues = {
  actionPath: string;
  payloadJson: string;
};

type CreateNestPlantEventFormProps = {
  nestPlantId: string;
};

const RegistryTagPreview: React.FC<{
  actionPath: string;
  payload: unknown | null;
}> = ({ actionPath, payload }) => {
  const path = normalizeActionPath(actionPath);
  const { data: registry, isFetching } = useGetActionPathRegistryQuery(path ? path : skipToken);

  if (!path) {
    return <Typography.Text type="secondary">Укажите action path</Typography.Text>;
  }

  if (isFetching && !registry) {
    return <Typography.Text type="secondary">Загрузка правил…</Typography.Text>;
  }

  if (payload === null) {
    return <Typography.Text type="secondary">Нажмите «Предпросмотр»</Typography.Text>;
  }

  const tagIds = growingContracts.collectMatchingAutoTagIds(
    registry?.autoTagRules ?? null,
    payload,
  );

  if (!tagIds.length) {
    return <Typography.Text type="secondary">Нет совпадений по правилам</Typography.Text>;
  }

  return (
    <Space wrap size={[4, 4]}>
      {tagIds.map(id => (
        <Tag key={id}>{id}</Tag>
      ))}
    </Space>
  );
};

export const CreateNestPlantEventForm: React.FC<CreateNestPlantEventFormProps> = ({
  nestPlantId,
}) => {
  const { message } = App.useApp();
  const [createEvent, { isLoading: isSaving }] = useCreateNestPlantEventMutation();
  const [previewPayload, setPreviewPayload] = useState<unknown | null>(null);

  return (
    <Formik<FormValues>
      initialValues={{ actionPath: "", payloadJson: "{}" }}
      onSubmit={async (values, { setSubmitting }) => {
        if (!nestPlantId.trim()) {
          message.warning("Укажите Nest Plant.id в поле выше");
          setSubmitting(false);
          return;
        }
        const path = normalizeActionPath(values.actionPath);
        if (!path) {
          message.warning("Укажите action path");
          setSubmitting(false);
          return;
        }
        const parsed = parseEventPayloadJson(values.payloadJson);
        if (!parsed.ok) {
          message.error(parsed.error);
          setSubmitting(false);
          return;
        }
        try {
          await createEvent({
            plantId: nestPlantId.trim(),
            actionPath: path,
            payloadJson: JSON.stringify(parsed.value),
          }).unwrap();
          message.success("Событие создано");
          setPreviewPayload(null);
        } catch (e) {
          message.error(e instanceof Error ? e.message : "Ошибка создания события");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting, values }) => (
        <Form>
          <Space direction="vertical" size="middle" style={{ width: "100%" }}>
            <Field name="actionPath">
              {({ field }: FieldProps<string>) => (
                <Input
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="plant.environment.reading"
                  addonBefore="actionPath"
                />
              )}
            </Field>
            <Field name="payloadJson">
              {({ field }: FieldProps<string>) => (
                <TextArea
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  rows={5}
                  placeholder='JSON payload, например {"environment":{"humidity":72}}'
                />
              )}
            </Field>
            <Space wrap>
              <Button
                htmlType="button"
                onClick={() => {
                  const path = normalizeActionPath(values.actionPath);
                  if (!path) {
                    message.warning("Укажите action path");
                    return;
                  }
                  const parsed = parseEventPayloadJson(values.payloadJson);
                  if (!parsed.ok) {
                    message.error(parsed.error);
                    return;
                  }
                  setPreviewPayload(parsed.value);
                }}
              >
                Предпросмотр тегов
              </Button>
              <Button type="primary" htmlType="submit" loading={isSubmitting || isSaving}>
                Отправить событие
              </Button>
            </Space>
            <div>
              <Typography.Text type="secondary">Auto-tag (клиент): </Typography.Text>
              <RegistryTagPreview actionPath={values.actionPath} payload={previewPayload} />
            </div>
          </Space>
        </Form>
      )}
    </Formik>
  );
};
