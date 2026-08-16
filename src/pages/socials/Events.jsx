import { CiSearch } from "react-icons/ci";
import { DashboardLayout } from "../components/DashboardLayout";
import { useState } from "react";

export function Events({ showSidebar, setShowSidebar }) {
  const [search, setSearch] = useState("");

  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="px-8 py-4 space-y-3">
        <h1 className="text-primary text-xl">Events</h1>
        <div className="section-shadow relative h-70 pt-6 flex justify-center flex-col items-center space-y-8">
          <div className="border border-black/20 absolute top-4 right-6 group w-30 focus-within:outline-2 focus-within:outline-primary/50 py-1">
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
            className="w-30"
          />
          <div className="text-center space-y-2">
            <h2 className="text-primary text-xl font-semibold">No Events</h2>
            <p className="font-light text-xs">No events found</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
