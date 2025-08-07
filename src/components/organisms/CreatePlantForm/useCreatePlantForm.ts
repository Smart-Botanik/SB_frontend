import { useFormik } from "formik";

import { ICreatePlantForm, IPlant } from "../../../../interfaces/IPlant";

const initialValues: ICreatePlantForm = {
  created: "",
  title: "",
  description: "",
  tags: [],
};

export const useCreatePlantForm = (plant?: IPlant) => {
  const formik = useFormik({
    onSubmit: (createPlantForm: ICreatePlantForm) => void 0,
    initialValues: plant || initialValues,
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
