import { DashboardLayout } from "../components/DashboardLayout";

export function Reporting({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout
      showSidebar={showSidebar}
      setShowSidebar={setShowSidebar}
    ></DashboardLayout>
  );
}
