import React from "react";
import { Create } from "@refinedev/antd";
import { Card, Typography } from "antd";

const { Title } = Typography;

export const StageCreate: React.FC = () => {
  return (
    <Create>
      <Card>
        <Title level={4}>Tạo Stage Mới</Title>
        <p>Form tạo stage mới sẽ được hiển thị ở đây.</p>
      </Card>
    </Create>
  );
}; 