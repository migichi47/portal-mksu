import { DashboardLayout } from "../components/DashboardLayout";

export function Deferment({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout
      showSidebar={showSidebar}
      setShowSidebar={setShowSidebar}
    ></DashboardLayout>
  );
}
