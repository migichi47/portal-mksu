
export function AuthLayout({children}) {
  return (
    <div className="flex h-screen flex-col sm:flex-row">
      <img
        src="http://portal.mksu.ac.ke/uploads/ee3b8b87-92fb-4e7f-934d-526732fb6217.png?v=503s4oSvUjTqdRxFR5WG7vNWKkXGdWScQ56unzpq0Dg"
        alt=""
        className="sm:w-[50%] object-cover min-h-screen"
      />
      <div className="space-y-4 sm:w-[50%] flex flex-col justify-center items-center">
        <img
          src="http://portal.mksu.ac.ke/uploads/d43faab3-a112-42cb-8375-3186da5c10a2.png?v=HNyhge_cT7bMssJGTooWoZTUB7VN_LMwsr79ZssMVLc"
          alt="mksu logo"
          className="w-25"
        />
        <h1 className="text-primary font-bold text-4xl">Hi, welcome back</h1>

        <div className="w-[68%]">{children}</div>
        <div className="text-xs font-semibold text-primary mb-4">
          Copyright © 2026- ABNO Softwares International
        </div>
      </div>
    </div>
  );
}
