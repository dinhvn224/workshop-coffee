import React from "react";
import { Edit } from "@refinedev/antd";
import { Card, Typography } from "antd";

const { Title } = Typography;

export const StageEdit: React.FC = () => {
  return (
    <Edit>
      <Card>
        <Title level={4}>Chỉnh Sửa Stage</Title>
        <p>Form chỉnh sửa stage sẽ được hiển thị ở đây.</p>
      </Card>
    </Edit>
  );
}; 