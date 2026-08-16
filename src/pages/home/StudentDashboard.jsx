import { RiCoinFill, RiFileMarkedFill, RiHotelLine } from "react-icons/ri";
import { DashboardLayout } from "../components/DashboardLayout";

export function StudentDashboard({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="relative px-15 py-8 space-y-5 sm:space-y-10">
        <div className="text-primary font-bold text-xs flex flex-col gap-5 sm:grid grid-cols-[70%_30%] sm:gap-5">
          <h1>Dashboard</h1>
          <div className="flex justify-between">
            <span>Finance</span>
            <span className="cursor-pointer hover:text-blue-600/90">View Statement</span>
          </div>
        </div>

        {/* sections */}
        <div className="sm:grid grid-cols-[70%_30%] gap-5 space-y-5">
          <div className="space-y-5">
            <section className="shadow-[1px_1px_5px_0px_rgba(0,0,0,0.2)] flex flex-col sm:flex-row py-10 rounded-sm gap-4 items-center px-6">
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
                className="w-20 mx-auto"
              />
            </section>

            <section className="space-y-7">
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

          <div className="flex flex-col gap-5 [&>section]:rounded-sm [&>section]:shadow-[1px_1px_5px_0px_rgba(0,0,0,0.2)]">
            <section className="bg-[rgb(13,110,253)] text-white flex justify-center py-10 gap-5 px-4">
              <div className="text-5xl">
                <RiCoinFill />
              </div>
              <div className="flex flex-col gap-3 max-w-24">
                <h3 className="font-bold">Fee Balance</h3>
                <span className="text-sm">KES 28,900.60</span>
                <button className="border w-fit py-1 px-2">Pay Now</button>
              </div>
            </section>

            <section className="bg-primary text-white flex justify-center py-10 gap-5 px-4">
              <div className="text-5xl">
                <RiFileMarkedFill />
              </div>
              <div className="max-w-50 space-y-1">
                <h3 className="font-bold text-xs">Semester May-Aug 2026</h3>
                <p className="text-[10px]">
                  Bachelor of Science (Computer Science)
                </p>
                <h3 className="font-semibold text-xs">
                  Current Session Progress
                </h3>
                <div className="bg-white h-3 relative rounded-sm mt-3">
                  <span className="absolute text-[9px] left-[40%]">92%</span>
                  <div className="bg-[rgb(13,110,253)] h-[inherit] w-[92%] rounded-l-sm" />
                </div>
              </div>
            </section>

            <section className="text-primary font-bold text-xl px-2 space-y-10 h-50 py-5">
              <div>Hostel Info</div>
              <div>
                <RiHotelLine className="text-5xl" />
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
