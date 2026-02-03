import React, { useState, useCallback } from "react";

import { Upload, Modal, type UploadProps } from "antd";

import styles from "./PhotoController.module.scss";
import ImgCrop from "antd-img-crop";

import type { IPhoto } from "@/interfaces";
import { authTransport } from "@/core/api/authTransport";
import { FILES_UPLOAD_URL } from "@/core/urls";
import type { RcFile } from "antd/es/upload";
import type { UploadFile } from "antd/es/upload/interface";
import type { UploadChangeParam } from "antd/lib/upload";
import { getBase64, getReadyFile, mapPhotosToUploadFiles, normalizeUploadResponse } from "./utils";

interface IPhotoControllerProps {
  photos?: IPhoto[];
  disabled?: boolean;
  limit?: number;

  onChange?: (photos: IPhoto[]) => void;
}

// Когда картинка загрузилась, необходимо произвести onChange
// с тем массивом что уже есть + новая загруженная картинка
// в formik хранятся загруженные фото (интерфейс IPhoto)

// Проблема:
// когда загружается картинка, пользователю необходимо показать
// состояние загрузки, для это необходимо каким-то образом "подмиксовать"
// айтем с загрузкой в айтемы photos (общий пул фотографий, которые уже загружены).

// Проблема 2:
// На случай ошибки, нужно так-же "подмиксовать" айтем с ошибкой в массив айтемов photos

// Решение было найдено:
// айтемы подмиксовываются используя getReadyFile

// Выяснить:
// Что происходит после вызова onSuccess в колбеке загрузки
// появляться ли загруженный айтем где ещё кроме колбека handleUpload
// для обработки загрузки нам хватило handleChange, оказывается что он вызывается дважды
// для состояния загрузки и для состояния загружен

// Выяснили:
// handleChange вызывается дважды во время операции загрузки, первый раз для сигнализации isLoading
// второй раз когда картинка была загружена.

// Решено:
// Использовать "совместное" api PhotoController и Formik, для предотвращения хранения лишних состояний
// локальный массив items для PhotoController

// Проблема:
// Оказалось что в поле формика photos попадает все что попало
// слишком примиксованное поле, там есть response, originalFileObj, xhr
// вероятно из этого затем нужно привести к правильному типу и использовать по месту
// во время сабмита, преобразовать этот примикосованный супертип к типу пригодный для загрузки

// Рассмотреть:
// Случай редактирования Note
// ищем как преобразовать тип photos к типу PhotoContoller.

// Изменения
// Пересмотреть тип PhotoContoller photos: IPhoto[]

// Выяснилось:
// Примиксованный файл оказался ничем иным как сквозным объектом без мапинга
// Необходимо:
// разрешить проблему мапинга, проблема перегонки одних данных в другие
// функция getReadyFile

// при сабмите отправляем скалярные Id для фото

export const PhotoController: React.FC<IPhotoControllerProps> = ({
  photos = [],
  disabled,
  onChange = () => void 0,
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const handleCancel = () => setPreviewOpen(false);
  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as RcFile);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf("/") + 1));
  };

  const handleChange = useCallback(
    ({ fileList }: UploadChangeParam<UploadFile>) => {
      const newPhotos = fileList.map(file => getReadyFile(file));

      console.log("newPhotos", newPhotos);
      onChange(newPhotos);
    },
    [onChange]
  );

  const handleUpload: NonNullable<UploadProps["customRequest"]> = useCallback(async options => {
    const { file, onSuccess, onError } = options;

    try {
      const formData = new FormData();
      formData.append("files", file as RcFile);

      const uploadResponse = await authTransport.post(FILES_UPLOAD_URL, formData);
      const uploaded = normalizeUploadResponse(uploadResponse);

      onSuccess?.(uploaded, file as RcFile);
    } catch (error) {
      onError?.(error as Error);
    }
  }, []);

  return (
    <div>
      <ImgCrop rotationSlider>
        <Upload
          customRequest={handleUpload}
          listType="picture-card"
          fileList={photos}
          onPreview={handlePreview}
          onChange={handleChange}
          className={styles.upload}
          disabled={disabled}
        >
          {photos.length < 5 && "+ Upload"}
        </Upload>
      </ImgCrop>

      <Modal open={previewOpen} title={previewTitle} footer={null} onCancel={handleCancel}>
        <img alt="example" style={{ width: "100%" }} src={previewImage} />
      </Modal>
    </div>
  );
};
