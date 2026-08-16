import { useState } from "react";
import { BiHide } from "react-icons/bi";
import { IoEyeOutline } from "react-icons/io5";
import { TbMessage2Question } from "react-icons/tb";

import { AuthLayout } from "./AuthLayout";
import { Link } from "react-router-dom";
export function SignUp() {
  const [viewPassword, setViewPassword] = useState(false);
  const [viewConfirmPassword, setViewConfirmPassword] = useState(false);

  return (
    <AuthLayout>
      <div className="space-y-4 w-full flex flex-col items-center">
        <p className="text-sm font-semibold ">
          To sign up, kindly fill the form below
        </p>
        <div className="bg-white shadow-[0_4px_10px_2px_rgba(0,0,0,0.2)] space-y-3 p-8 text-sm flex flex-col rounded-sm w-full">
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

          <div className="flex flex-col gap-3">
            <label className="font-semibold">Confirm Password</label>
            <div className="relative border border-black/30 w-full flex items-center">
              <input
                type={viewConfirmPassword ? "text" : "password"}
                placeholder="Confirm your Password"
                className="w-[90%] px-2 py-1 outline-primary/80  focus:outline-1  focus:shadow-[0_0_0_4px_rgba(59,60,152,0.2)]"
              />
              <span
                className="w-fit cursor-pointer"
                onClick={() => setViewConfirmPassword((prev) => !prev)}
              >
                {viewConfirmPassword ? (
                  <IoEyeOutline className="ml-1" />
                ) : (
                  <BiHide className="ml-1" />
                )}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center px-3">
            <div>
              <TbMessage2Question title="help?" className="text-primary" />
            </div>
            <div className="flex justify-center items-center gap-3">
              <div>
                <input className="mr-1" type="radio" name="status" />
                <label htmlFor="">Student</label>
              </div>
              <div>
                <input className="mr-1" type="radio" name="status" />
                <label htmlFor="">Employee</label>
              </div>
            </div>
          </div>
          <Link
            to={"/"}
            className="bg-primary text-white font-semibold py-2 cursor-pointer flex justify-center hover:scale-98 hover:shadow-2xl duration-100"
          >
            Submit
          </Link>
        </div>

        <p className="text-sm font-semibold">
          <span className="">Already have an account ?</span>
          <Link
            className="text-primary ml-1 cursor-pointer hover:underline"
            to={"/"}
          >
            Log In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
