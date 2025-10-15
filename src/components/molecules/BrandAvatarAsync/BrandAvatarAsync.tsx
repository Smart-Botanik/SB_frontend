import React, { useEffect, useState } from "react";

import { Skeleton, Image } from "antd";

import { brandsService } from "@/services";

interface IBrandAvatarAsyncProps {
  brandId: string;
  size?: number;
}

export const BrandAvatarAsync: React.FC<IBrandAvatarAsyncProps> = ({
  brandId,
  size = 24,
}) => {
  const [avatarSrc, setAvatarSrc] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(() => true);
    brandsService.getBrandAvatar(brandId).then((avatarSrc) => {
      setAvatarSrc(avatarSrc);
      setIsLoading(() => false);
    });
  }, []);

  return isLoading ? (
    <Skeleton.Avatar size={size} />
  ) : (
    <Image src={avatarSrc} width={size} />
  );
};
