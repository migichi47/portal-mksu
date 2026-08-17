import { DashboardLayout } from "../components/DashboardLayout";

export function Reporting({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="px-8 py-5 space-y-2">
        <div className="flex justify-between">
          <h1 className="text-primary font-bold text-xs">Reporting</h1>
          <button className="bg-primary text-white flex items-center gap-1 py-1 px-3">
            <span>+</span>
            <span className="text-sm">Report</span>
          </button>
        </div>
        <section className="section-shadow p-3 pb-8">
          <table className="border-t border-l border-r border-black/10 [&>tr]:border-b [&>tr]:border-black/10 flex flex-col [&>tr]:px-2 [&>tr]:py-3 text-xs [&>tr]:[&>th]:font-normal [&>tr]:[&>th]:text-start [&>tr]:grid [&>tr]:grid-cols-3 [&>tr]:gap-2">
            <tr className="bg-black/5 ">
              <th>Semester</th>
              <th>Date Reported</th>
              <th>Type</th>
            </tr>
            <tr>
              <th>Semester Jan-April 2026</th>
              <th>4/14/2026 6:47:18 AM</th>
              <th>Reported Online</th>
            </tr>
            <tr>
              <th>Semester Sep-Dec 2025</th>
              <th>8/25/2025 12:00:00 AM</th>
              <th>Reported Via ERP</th>
            </tr>
          </table>
        </section>
      </div>
    </DashboardLayout>
  );
}
