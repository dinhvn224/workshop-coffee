import { Refine } from "@refinedev/core";
import {
  ErrorComponent,
  useNotificationProvider,
  ThemedLayoutV2,
  ThemedSiderV2,
} from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";

import { dataProvider } from "./providers/dataProvider";
import { App as AntdApp } from "antd";
import { BrowserRouter, Route, Routes, Outlet } from "react-router-dom";
import routerBindings, {
  NavigateToResource,
  UnsavedChangesNotifier,
  DocumentTitleHandler,
} from "@refinedev/react-router";
import { ColorModeContextProvider } from "./contexts/color-mode";
import { Header } from "./components/header";
import { AppstoreOutlined } from "@ant-design/icons";
import {
  StageList,
  StageCreate,
  StageEdit,
  StageShow,
} from "./pages/stages";

function App() {
  return (
    <BrowserRouter>
      <ColorModeContextProvider>
        <AntdApp>
          <Refine
            dataProvider={dataProvider(
              import.meta.env.VITE_BE_API_URL || "https://be-nestjs-crm-production.up.railway.app"
            )}
            notificationProvider={useNotificationProvider}
            routerProvider={routerBindings}
            resources={[
              {
                name: "stages",
                list: "/stages",
                create: "/stages/create",
                edit: "/stages/edit/:id",
                show: "/stages/show/:id",
                meta: {
                  canDelete: true,
                  icon: <AppstoreOutlined />,
                },
              },
            ]}
            options={{
              syncWithLocation: true,
              warnWhenUnsavedChanges: true,
              useNewQueryKeys: true,
              projectId: "eA9seV-MdQw4Z-qzamgL",
            }}
          >
            <Routes>
              <Route
                element={
                  <ThemedLayoutV2
                    Header={Header}
                    Sider={(props) => <ThemedSiderV2 {...props} fixed />}
                  >
                    <Outlet />
                  </ThemedLayoutV2>
                }
              >
                <Route element={<NavigateToResource resource="stages" />} />
                <Route path="/stages">
                  <Route index element={<StageList />} />
                  <Route path="create" element={<StageCreate />} />
                  <Route path="edit/:id" element={<StageEdit />} />
                  <Route path="show/:id" element={<StageShow />} />
                </Route>
                <Route path="*" element={<ErrorComponent />} />
              </Route>
            </Routes>

            <UnsavedChangesNotifier />
            <DocumentTitleHandler />
          </Refine>
        </AntdApp>
      </ColorModeContextProvider>
    </BrowserRouter>
  );
}

export default App;
