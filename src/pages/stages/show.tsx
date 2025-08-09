import React from "react";
import { Show } from "@refinedev/antd";
import { Card, Typography } from "antd";

const { Title } = Typography;

export const StageShow: React.FC = () => {
  return (
    <Show>
      <Card>
        <Title level={4}>Chi tiết Stage</Title>
        <p>Thông tin chi tiết stage sẽ được hiển thị ở đây.</p>
      </Card>
    </Show>
  );
}; 