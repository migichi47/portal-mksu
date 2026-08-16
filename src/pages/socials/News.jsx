import { CiSearch } from "react-icons/ci";
import { DashboardLayout } from "../components/DashboardLayout";

export function News(showSidebar, setShowSidebar) {
  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="px-5 py-2 space-y-2">
        <h1 className="text-primary font-semibold">News</h1>
        <div className="section-shadow">
          <div>
            <input type="text" placeholder="search" />
            <span>
              <CiSearch />
            </span>
          </div>
          <img
            src="http://portal.mksu.ac.ke/assets/images/empty-box.png"
            alt=""
          />
          <h2>No News</h2>
          <p>No news found</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
