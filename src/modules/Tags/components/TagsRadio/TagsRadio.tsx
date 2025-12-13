import React from "react";

import SVG from "react-inlinesvg";

import { Button, Flex, Skeleton } from "antd";
import { useField, useFormikContext } from "formik";

import { useTags } from "../../hooks/useTags";

import type { ITag } from "@/interfaces";

interface ITagsRadioProps {
  fieldName: string;
}

export const TagsRadio: React.FC<ITagsRadioProps> = ({ fieldName }) => {
  const { setFieldValue, isSubmitting } = useFormikContext();
  const [field] = useField<ITag[]>(fieldName);
  const { tags, isLoading: tagsLoading, isSuccess: tagsLoaded } = useTags();
  const checkedTags = field.value?.map(item => item.id);

  const onSelect = (tag: ITag) => {
    const checked = checkedTags?.includes(tag.id);

    console.log("checked - checked - checked", checked);

    if (checked) {
      const value = field.value.filter(item => item.id !== tag.id);
      setFieldValue(fieldName, value);
      return;
    }

    if (!checked) {
      setFieldValue(fieldName, [...(field.value || []), tag]);
    }
  };

  return (
    <Flex gap={8} wrap>
      {tagsLoading && (
        <>
          <Skeleton.Button />
          <Skeleton.Button />
          <Skeleton.Button />
          <Skeleton.Button />
        </>
      )}
      {tagsLoaded && (
        <>
          {tags?.map(tag => {
            // const checked = !!field.value?.find(item => item.id === tag.id);
            const checked = checkedTags?.includes(tag.id);

            return (
              <Button
                disabled={isSubmitting}
                key={tag.id}
                icon={<SVG src={tag.icon.url} width={18} />}
                onClick={() => onSelect(tag)}
                style={{ height: "26px" }}
                type={checked ? "primary" : "default"}
              >
                {tag.name}
              </Button>
            );
          })}
        </>
      )}
    </Flex>
  );
};
