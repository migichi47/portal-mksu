import { CiSearch } from "react-icons/ci";
import { DashboardLayout } from "../components/DashboardLayout";
import { useState } from "react";

export function News(showSidebar, setShowSidebar) {
  const [search, setSearch] = useState("");
  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="px-8 py-3 space-y-3">
        <h1 className="text-primary font-semibold">News</h1>
        <div className="section-shadow relative p-6">
          <div className="border border-black/20 absolute right-6 group w-30 focus-within:outline-2 focus-within:outline-primary/50 py-1">
            <input
              id="input"
              type="text"
              className="w-full outline-0 pl-1 z-10"
              onChange={(e) => setSearch(e.target.value)}
            />
            <label
              for="input"
              className={`${search && "hidden"} absolute top-1 left-1 text-black/70 flex items-center cursor-text`}
            >
              <CiSearch /> <span className="pl-1">Search</span>
            </label>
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
