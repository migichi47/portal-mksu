import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function DashboardLayout({ showSidebar, setShowSidebar, children }) {
  return (
    <div>
      <Header setShowSidebar={setShowSidebar} />
      <div className="flex">
        <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
        <main className={`${showSidebar ? "ml-55" : "ml-15"} flex-1 mt-15`}>
          {children}
        </main>
      </div>
    </div>
  );
}
