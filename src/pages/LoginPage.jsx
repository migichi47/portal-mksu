import { useState } from "react";
import { BiHide } from "react-icons/bi";
import { IoEyeOutline } from "react-icons/io5";

export function LoginPage() {
  const [viewPassword, setViewPassword] = useState(false);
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
        <p className="text-sm font-semibold ">
          Please fill in your details to log in
        </p>
        <div className="bg-white shadow-[0_4px_10px_2px_rgba(0,0,0,0.2)] space-y-3 p-8 text-sm flex flex-col w-[68%] rounded-sm">
          <div className="flex flex-col gap-3">
            <label className="font-semibold">Username</label>
            <input
              type="text"
              name=""
              id=""
              placeholder="Student No/ Employee No"
              className="border border-black/30 px-2 py-1 outline-primary/80  focus:outline-1  focus:shadow-[0_0_0_4px_rgba(59,60,152,0.2)]"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-semibold">Password</label>
            <div className="relative border border-black/30 w-full flex items-center">
              <input
                type={viewPassword ? "text" : "password"}
                placeholder="Enter your Password"
                className="w-[90%] px-2 py-1 outline-primary/80  focus:outline-1  focus:shadow-[0_0_0_4px_rgba(59,60,152,0.2)]"
              />
              <span
                className="w-fit cursor-pointer"
                onClick={() => setViewPassword((prev) => !prev)}
              >
                {viewPassword ? (
                  <IoEyeOutline className="ml-1" />
                ) : (
                  <BiHide className="ml-1" />
                )}
              </span>
            </div>
          </div>

          <div className="flex justify-between">
            <label
              htmlFor=""
              className="font-semibold text-[12px] flex gap-1 items-center"
            >
              <input
                type="radio"
                className="appearance-none w-3 h-3 rounded-xs border border-black/30 cursor-pointer"
              />
              Remember me
            </label>
            <p className="cursor-pointer text-primary font-semibold text-xs">
              Forgot Password?
            </p>
          </div>
          <button className="bg-primary text-white font-semibold py-2 cursor-pointer hover:scale-98 hover:shadow-2xl duration-100">
            Sign In
          </button>
        </div>
        <p className="text-sm font-semibold">
          <span className="">Don't have an account ?</span>
          <span className="text-primary ml-1 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
        <div className="text-xs font-semibold text-primary">
          Copyright © 2026- ABNO Softwares International
        </div>
      </div>
    </div>
  );
}
