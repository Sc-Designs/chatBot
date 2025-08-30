import React, { useContext, useState } from "react";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useForm } from "react-hook-form";
import api from "../config/axios";
import { UserContext } from '../context/user';
import { useNavigate } from "react-router-dom";
import { initializeSocket } from "../socket/socket";
const Login = () => {
   const { setUser } = useContext(UserContext);
  const [passShow, setpassShow] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitFunction = async (data)=>{
    const res = await api.post("/api/users/login", data);
    setUser(res.data.user);
    try {
      initializeSocket();
    } catch (e) {
      console.warn("Socket init failed:", e.message || e);
    }
    navigate("/chat")
  }

  return (
    <div className="w-full h-screen flex bg-black">
      <div className="h-full w-1/2">
        <img
          src="./premium_photo-1754433115781-a0f536b10258.avif"
          className="w-full h-full object-cover brightness-60"
          alt=""
        />
      </div>
      <div className="h-full w-1/2 flex flex-col items-center justify-center gap-y-4 text-white">
        <h1 className="font-Chillax text-5xl font-medium mb-5">
          Wellcome User on Roxi Ai
        </h1>
        <form
          onSubmit={handleSubmit(submitFunction)}
          className="px-6 py-5 border-1 font-Satoshi border-white/20 w-3/5 rounded-md">
          <h1 className="font-Chillax text-2xl font-medium mb-4 uppercase tracking-widest text-center">
            Login
          </h1>
          <div className="w-full flex flex-col gap-y-1 mb-5">
            <small>Email</small>
            {errors.email && (
              <p className="text-red-400">{errors.email.message}</p>
            )}
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
              type="email"
              placeholder="example@example.com"
              className="outline-none invalid:border-pink-500 invalid:text-pink-500 border-2 rounded px-2 py-1 border-white/20"
            />
          </div>
          <div className="w-full flex flex-col gap-y-1 mb-10">
            <small>Password</small>
            {errors.password && (
              <p className="text-red-400">{errors.password.message}</p>
            )}
            <div className="w-full border-2 items-center pr-2 border-white/20 rounded flex gap-x-2">
              <input
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message:
                      "Password must be 8+ chars, include upper, lower, number & special char",
                  },
                })}
                type={passShow ? "text" : "password"}
                placeholder="•••••••••••••••"
                className={`outline-none w-full px-2 py-1 ${
                  passShow && "text-green-400"
                } `}
              />
              {passShow ? (
                <IoEye
                  className="cursor-pointer text-green-400"
                  onClick={() => setpassShow(false)}
                />
              ) : (
                <IoEyeOff
                  className="cursor-pointer text-red-400"
                  onClick={() => setpassShow(true)}
                />
              )}
            </div>
          </div>
          <button
            type="submit"
            className="bg-white cursor-pointer transition-colors duration-300 hover:bg-white/70 text-black w-full rounded py-2 mb-4">
            Login
          </button>
          <abbr
            title="Forget your password"
            className="text-right no-underline text-zinc-400 cursor-pointer transition-colors duration-300 hover:text-zinc-200">
            <h1>Forget Password?</h1>
          </abbr>
        </form>
      </div>
    </div>
  );
};

export default Login;
