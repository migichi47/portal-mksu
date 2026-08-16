export function Sidebar({ showSidebar }) {
  return (
    <div className={`${showSidebar ? "w-40" : "w-13"} bg-white z-10`}>
      <div className="fixed text-white top-20 bg-primary h-full w-[inherit]">
        <div className={`absolute w-full -top-18 ${showSidebar && "pl-5"}`}>
          <img
            src="http://portal.mksu.ac.ke/uploads/957beee9-25f3-4685-8bc0-3dc31ab280fc.png"
            alt=""
            className="w-12"
          />
        </div>

        <div>Hello</div>
      </div>
    </div>
  );
}
