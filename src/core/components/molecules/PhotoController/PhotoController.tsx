import React, { useState, useCallback } from "react";

import { Upload, Modal, type UploadProps } from "antd";
import ImgCrop from "antd-img-crop";

import styles from "./PhotoController.module.scss";
import { getBase64, getReadyFile, normalizeUploadResponse } from "./utils";

import type { IPhoto } from "@/interfaces";
import type { RcFile } from "antd/es/upload";
import type { UploadFile } from "antd/es/upload/interface";
import type { UploadChangeParam } from "antd/lib/upload";

import { authTransport } from "@/core/api/authTransport";
import { backendUrls } from "@/core/routing/routes";

interface IPhotoControllerProps {
  photos?: IPhoto[];
  disabled?: boolean;
  limit?: number;

  onChange?: (photos: IPhoto[]) => void;
}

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

      const uploadResponse = await authTransport.post(backendUrls.upload, formData);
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
