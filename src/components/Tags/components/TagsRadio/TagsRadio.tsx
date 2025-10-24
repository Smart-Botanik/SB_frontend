import React from "react";

import SVG from "react-inlinesvg";

import { Button, Flex, Skeleton } from "antd";
import { Field, useField, type FieldProps } from "formik";

import { useTags } from "../../hooks/useTags";

import type { INote, ITag } from "@/interfaces";

// import { useGetTagsQuery } from "@/api";

interface ITagsRadioProps {
  fieldName: string;
}

export const TagsRadio: React.FC<ITagsRadioProps> = ({ fieldName }) => {
  const [field, _, { setValue }] = useField<ITag[]>(fieldName);

  const { tags, isLoading: tagsLoading, isSuccess: tagsLoaded } = useTags();

  console.log("tags - tags - tags", tags);

  const onSelect = (tag: ITag) => {
    const checked = !!field.value?.find(item => item.id === tag.id);

    if (checked) {
      const value = field.value.filter(item => item.id !== tag.id);
      setValue(value);
      return;
    }

    if (!checked) {
      setValue([...field.value, tag]);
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
        <Field name={fieldName}>
          {({ field }: FieldProps<INote["tags"]>) => {
            return tags?.map(tag => {
              const checked = !!field.value?.find(item => item.id === tag.id);

              return (
                <Button
                  key={tag.id}
                  style={{
                    height: "26px",
                  }}
                  type={checked ? "primary" : "default"}
                  onClick={() => onSelect(tag)}
                  icon={<SVG src={tag.icon.url} width={18} />}
                >
                  {tag.name}
                </Button>
              );
            });
          }}
        </Field>
      )}
    </Flex>
  );
};
