import React, { useMemo } from "react";

import { Image, Row, Col, Flex } from "antd";

import { Separator } from "../../../atoms";

import styles from "./Statistics.module.scss";

import type { IPhoto } from "@/interfaces";


interface INotePhotosGridProps {
  photos?: IPhoto[];
}

const getPhotoUrl = (photo: IPhoto): string | undefined =>
  photo.previewUrl || photo.formats?.thumbnail?.url || photo.url;

export const NotePhotosGrid: React.FC<INotePhotosGridProps> = ({ photos = [] }) => {
  const preparedPhotos = useMemo(
    () =>
      photos
        .map(photo => ({
          ...photo,
          displayUrl: photo.url,
        }))
        .filter(photo => Boolean(photo.displayUrl)),
    [photos]
  );

  if (!preparedPhotos.length) {
    return null;
  }

  return (
    <Flex style={{ padding: "0.25rem 0.85rem" }} vertical>
      <Separator className={styles.separator}>Фотографии</Separator>
      <Row className={styles.galleryWrapper}>
        <Image.PreviewGroup>
          <Row className={styles.galleryContainer} gutter={[8, 8]}>
            {preparedPhotos.map(photo => (
              <Col key={photo.uid || photo.documentId || photo.id} xs={12} sm={6} md={6} lg={6}>
                <Image
                  className={styles.galleryItem}
                  src={photo.displayUrl}
                  alt={photo.name}
                  preview
                />
              </Col>
            ))}
          </Row>
        </Image.PreviewGroup>
      </Row>
    </Flex>
  );
};
