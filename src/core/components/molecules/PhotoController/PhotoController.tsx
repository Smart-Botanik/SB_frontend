import React, { useState, useCallback } from "react";

import { Upload, Modal } from "antd";
import ImgCrop from "antd-img-crop";

import type { IPhoto } from "@/interfaces";
import type { RcFile } from "antd/es/upload";
import type { UploadFile } from "antd/es/upload/interface";
import type { UploadChangeParam } from "antd/lib/upload";


const getBase64 = (file: RcFile): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

interface IPhotoControllerProps {
  photos?: IPhoto[];
  disabled?: boolean;

  onChange?: (photos: IPhoto[]) => void;
}

const getReadyFile = (file: UploadFile): IPhoto => {
  if (file.response) {
    return {
      uid: file.uid,
      name: file.name,
      status: file.status,
      url: file.response.url || "",
    };
  }

  return {
    uid: file.uid,
    name: file.name,
    status: file.status,
  };
};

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
    setPreviewTitle(
      file.name || file.url!.substring(file.url!.lastIndexOf("/") + 1)
    );
  };

  const handleChange = useCallback(
    ({ file }: UploadChangeParam<UploadFile>) => {
      const isExisted = photos.find((listFile) => listFile.uid === file.uid);

      if (isExisted) {
        const files = photos.map((listFile) =>
          listFile.uid === file.uid ? getReadyFile(file) : listFile
        );

        onChange(files);

        return;
      }

      onChange([...photos, getReadyFile(file)]);
    },
    [onChange, photos]
  );

  return (
    <div>
      <ImgCrop rotationSlider>
        <Upload
          action="/api/files/images"
          listType="picture-card"
          fileList={photos}
          onPreview={handlePreview}
          onChange={handleChange}
          disabled={disabled}
          style={{
            width: "80px",
            height: "80px",
          }}
        >
          {photos.length < 5 && "+ Upload"}
        </Upload>
      </ImgCrop>

      <Modal
        open={previewOpen}
        title={previewTitle}
        footer={null}
        onCancel={handleCancel}
      >
        <img alt="example" style={{ width: "100%" }} src={previewImage} />
      </Modal>
    </div>
  );
};
