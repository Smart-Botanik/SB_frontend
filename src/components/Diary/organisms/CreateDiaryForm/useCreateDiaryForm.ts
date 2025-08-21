import { useFormik } from "formik";

import type { ICreateDiaryForm, IDiary } from "@/interfaces";

const initialValues: ICreateDiaryForm = {
  created: "",
  title: "",
  description: "",
  tags: [],
};

export const useCreateDiaryForm = (diary?: IDiary) => {
  const formik = useFormik({
    onSubmit: (createDiaryForm: ICreateDiaryForm) => void 0,
    initialValues: diary || initialValues,
    enableReinitialize: true,
    validate(values) {
      if (!values.title) {
        return {
          title: "Добавьте заголовок",
        };
      }

      return {};
    },
  });

  const { setFieldValue, values } = formik;

  const onTitleChange = (value: string) => {
    setFieldValue("title", value);
  };

  const onDescriptionChange = (value: string) => {
    setFieldValue("description", value);
  };

  return {
    onDescriptionChange,
    onTitleChange,
    title: values.title,
    description: values.description,
    errors: formik.errors,
    formik,
  };
};
