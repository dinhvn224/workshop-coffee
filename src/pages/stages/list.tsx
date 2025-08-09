import React from "react";
import { List } from "@refinedev/antd";
import { Card, Typography, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title } = Typography;

export const StageList: React.FC = () => {
  return (
    <List
      headerProps={{
        extra: (
          <Button
            type="primary"
            icon={<PlusOutlined />}
          >
            Tạo Stage Mới
          </Button>
        ),
      }}
    >
      <Card>
        <Title level={4}>Danh sách Stages</Title>
        <p>Stages module đang hoạt động!</p>
        <p>Đây là trang danh sách stages.</p>
      </Card>
    </List>
  );
}; 