import { DashboardLayout } from "../components/DashboardLayout";

export function Message({ showSidebar, setShowSidebar }) {
  return (
    <DashboardLayout showSidebar={showSidebar} setShowSidebar={setShowSidebar}>
      <div className="py-5 px-10 space-y-1 flex flex-col h-430 sm:h-225">
        <h1 className="text-primary font-semibold text-lg">Message</h1>
        <div className="section-shadow grid sm:grid-cols-[40%_60%] grid-rows-2 sm:grid-rows-1 h-full">
          <div className="sm:border-r py-5 sm:border-b-0 border-b border-black/20 space-y-3 px-5">
            <div className="text-white [&>button]:px-3 [&>button]:py-1 space-x-2">
              <button className="bg-primary">All Contacts</button>
              <button className="bg-gray-500">Inbox-(0)</button>
            </div>
            <div>
              <input
                className="border border-black/20 rounded-xs text-xs py-1 pl-4 outline-0"
                type="text"
                placeholder="search"
              />
            </div>
          </div>

          <div className="pt-5 pb-20 flex flex-col pl-8 justify-end px-5">
            <div className="flex justify-between gap-[10%] items-center">
              <input
                type="text"
                placeholder="Enter text here"
                className="min-w-0 border grow border-black/20 rounded-xs text-xs py-3 pl-3 outline-0"
              />
              <button className="bg-primary text-white px-3 h-8 py-1">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
