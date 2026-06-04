import React, { useState } from "react";

import * as growingContracts from "@growing/contracts";
import { observer } from "mobx-react-lite";
import { App, Button, Input, Select, Space, Tag, Typography } from "antd";
import { Field, Form, Formik, type FieldProps } from "formik";

import { parseEventPayloadJson } from "./parseEventPayloadJson";

import {
  useActionPathRegistries,
  useActionPathRegistry,
  useCreateNestPlantEvent,
} from "@/core/hooks";
import { normalizeActionPath } from "@/core/utils/registryPathUtils";

const { TextArea } = Input;

type FormValues = {
  actionPath: string;
  payloadJson: string;
};

type CreateNestPlantEventFormProps = {
  nestPlantId: string;
  onCreated?: () => void;
};

const RegistryTagPreview = observer(function RegistryTagPreview({
  actionPath,
  payload,
}: {
  actionPath: string;
  payload: unknown | null;
}) {
  const path = normalizeActionPath(actionPath);
  const { data: registry, isFetching } = useActionPathRegistry(path || undefined);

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
});

export const CreateNestPlantEventForm = observer(function CreateNestPlantEventForm({
  nestPlantId,
  onCreated,
}: CreateNestPlantEventFormProps) {
  const { message } = App.useApp();
  const { createNestPlantEvent, isCreating } = useCreateNestPlantEvent();
  const [previewPayload, setPreviewPayload] = useState<unknown | null>(null);
  const { data: registryPage, isFetching: registryLoading } = useActionPathRegistries({
    limit: 200,
    offset: 0,
    targetType: "Plant",
  });
  const readyActionPaths = React.useMemo(
    () =>
      (registryPage?.items ?? [])
        .map(item => normalizeActionPath(item.actionPath))
        .filter((path): path is string => Boolean(path))
        .sort(),
    [registryPage?.items]
  );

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
          await createNestPlantEvent({
            plantId: nestPlantId.trim(),
            actionPath: path,
            payloadJson: JSON.stringify(parsed.value),
          });
          message.success("Событие создано");
          setPreviewPayload(null);
          onCreated?.();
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
                <Select
                  showSearch
                  allowClear
                  loading={registryLoading}
                  value={field.value || undefined}
                  onChange={value => {
                    const nextValue = value ?? "";
                    field.onChange({
                      target: { name: field.name, value: nextValue },
                    });
                  }}
                  onBlur={() => {
                    field.onBlur({
                      target: { name: field.name },
                    });
                  }}
                  placeholder="Выберите action path из реестра"
                  options={readyActionPaths.map(path => ({ value: path, label: path }))}
                  dropdownRender={menu => (
                    <>
                      {menu}
                      <Typography.Text type="secondary" style={{ display: "block", padding: 8 }}>
                        Готовые пути из Action Path Registry (Plant)
                      </Typography.Text>
                    </>
                  )}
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
              <Button type="primary" htmlType="submit" loading={isSubmitting || isCreating}>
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
});
