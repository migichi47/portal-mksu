import { RiCoinFill, RiFileMarkedFill, RiHotelLine } from "react-icons/ri";
import { DashboardLayout } from "../components/DashboardLayout";

export function StudentDashboard({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="relative px-15 py-8 space-y-10">
        <div className="text-primary font-bold text-xs grid grid-cols-[70%_30%] gap-5">
          <h1>Dashboard</h1>
          <div className="flex justify-between">
            <span>Finance</span>
            <span>View Statement</span>
          </div>
        </div>

        {/* sections */}
        <div className="grid grid-cols-[70%_30%] gap-5">
          <div className="space-y-5">
            <section className="shadow-[1px_1px_5px_0px_rgba(0,0,0,0.2)] flex h-40 rounded-sm gap-4 items-center px-6">
              <div className="space-y-4">
                <h2 className="text-primary font-bold text-xl">
                  Welcome back, Kimani
                </h2>
                <p className="text-[13px]">
                  We're delighted to have you. Need help on system walk through?
                  Navigate to virtual assistant on the side menu
                </p>
              </div>
              <img
                src="http://portal.mksu.ac.ke/assets/images/sd.svg"
                alt=""
                className="w-20"
              />
            </section>

            <section className="space-y-3">
              <div className="text-primary flex justify-between px-2">
                <span className="font-semibold">Current Registered Units</span>
                <span>View All</span>
              </div>
              <section className="shadow-[1px_1px_5px_0px_rgba(0,0,0,0.2)] flex h-65 rounded-sm flex-col text-xs border border-black/20">
                <div className="flex w-full justify-between bg-bl px-2 border-b border-black/20 bg-black/5 h-10">
                  <span>Unit Name</span>
                  <span>Unit Code</span>
                  <span>Status</span>
                </div>
                <div className="flex flex-col items-center justify-center h-48">
                  <img
                    src="http://portal.mksu.ac.ke/assets/images/empty-box.png"
                    alt=""
                    className="w-30"
                  />
                  <div className="flex flex-col items-center gap-2">
                    <span className="font-semibold">No Units</span>
                    <span>No registered units for current semester found</span>
                  </div>
                </div>
                <div className="border-t border-black/20" />
              </section>
            </section>
          </div>

          <div>
            <section>
              <div>
                <RiCoinFill />
              </div>
              <div>
                <h3>Fee Balance</h3>
                <span>KES 28,900.60</span>
                <button>Pay Now</button>
              </div>
            </section>

            <section>
              <div>
                <RiFileMarkedFill />
              </div>
              <div>
                <h3>Semester May-Aug 2026</h3>
                <p>Bachelor of Science (Computer Science)</p>
                <h3>Current Session Progress</h3>
                <div>
                  <span>92%</span>
                  <div />
                </div>
              </div>
            </section>

            <section>
              <div>Hostel Info</div>
              <div>
                <RiHotelLine />
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
