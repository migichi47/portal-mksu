import { DashboardLayout } from "../components/DashboardLayout";

export function HostelBooking({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout
      showSidebar={showSidebar}
      setShowSidebar={setShowSidebar}
    ></DashboardLayout>
  );
}
