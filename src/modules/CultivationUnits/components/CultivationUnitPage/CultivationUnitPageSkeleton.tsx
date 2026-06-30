import React from "react";

import { Card, Flex, Skeleton } from "antd";

export const CultivationUnitPageSkeleton: React.FC = () => (
  <Flex vertical gap={16} style={{ maxWidth: 960 }}>
    <Skeleton.Button active style={{ width: 96 }} />
    <Card>
      <Skeleton.Image active style={{ width: "100%", height: 220, marginBottom: 16 }} />
      <Skeleton active paragraph={{ rows: 2 }} />
    </Card>
    <Card>
      <Skeleton active paragraph={{ rows: 4 }} />
    </Card>
    <Card>
      <Skeleton active paragraph={{ rows: 6 }} />
    </Card>
  </Flex>
);
