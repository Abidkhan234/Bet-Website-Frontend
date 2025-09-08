import { useState } from "react";
import useUIContext from "../../Context/UIContext";
import modalImage from "../../public/Modal-images/bet-login-img.png";
import { IoClose } from "react-icons/io5";
import { IoIosEyeOff, IoMdEye } from "react-icons/io";
import { authLinks } from "../Constant/data.js";
import useAuth from "../../Context/AuthContext.jsx";

const Modal = () => {
  const { selectedModal, setSelectedModal, setIsModalOpen } = useUIContext();

  const [showPassword, setShowPassword] = useState(false);
  const { handleLogin, userData, setUserData } = useAuth();

  return selectedModal.includes("login") ? (
    <div className="grid grid-cols-12 gap-2 h-full w-full">
      <div
        className="md:col-span-5 col-span-12 h-full md:max-h-full min-h-[150px] w-full bg-cover bg-no-repeat bg-center flex justify-start items-end py-2 px-3"
        style={{ backgroundImage: `url(${modalImage})` }}
      >
        <div className="bg-[#232832] border border-[#52596a] p-1 w-[200px] rounded-md flex gap-2 items-center">
          <button
            className="font-medium text-base bg-[#71d100] text-black py-2 basis-[50%] transition-colors duration-200 rounded-sm cursor-pointer"
            onClick={() => setSelectedModal("login")}
          >
            Login
          </button>
          <button
            className="font-medium text-base bg-[#15191f] text-[#52596a] py-2 basis-[50%]  transition-colors duration-200 rounded-sm  cursor-pointer"
            onClick={() => setSelectedModal("register")}
          >
            Register
          </button>
        </div>
      </div>
      <div className="md:col-span-7 col-span-12">
        <form
          className="w-full flex flex-col md:gap-5 gap-4 py-2 px-3 justify-between h-full"
          onSubmit={(e) => handleLogin(e)}
        >
          <div className="flex justify-end items-center">
            <button
            type="button"
              className="cursor-pointer text-2xl text-white"
              onClick={() => setIsModalOpen(false)}
            >
              <IoClose />
            </button>
          </div>
          <div className="flex flex-col gap-3 text-white">
            <h1 className="font-bold md:text-4xl text-3xl">
              <span className="text-[#71d100]">Login</span> to your account
            </h1>
            <p className="font-medium text-sm text-[#fcfcfcb3]">
              Enter your credentials to active your account
            </p>
          </div>
          <div className="text-[#71d100] flex flex-col gap-2">
            <label htmlFor="email" className="font-medium text-sm ms-2">
              Email Address
            </label>
            <input
              type="text"
              id="email"
              name="email"
              onChange={(e) =>
                setUserData({ ...userData, [e.target.name]: e.target.value })
              }
              autoComplete="off"
              value={userData.email}
              className="py-3 px-2 placeholder:text-white border border-[#52596a] rounded-xl bg-transparent outline-none text-sm"
              placeholder="Ex:Baker Davis"
            />
          </div>
          <div className="text-[#71d100] flex flex-col gap-2">
            <label htmlFor="password" className="font-medium text-sm ms-2">
              Password
            </label>
            <div className="w-full border border-[#52596a] rounded-xl flex justify-between items-center pe-2">
              <input
                type={`${showPassword ? "text" : "password"}`}
                id="password"
                autoComplete="off"
                value={userData.password}
                name="password"
                className="py-3 px-2 placeholder:text-white  bg-transparent outline-none grow text-sm"
                placeholder="Ex:Baker Davis"
                onChange={(e) =>
                  setUserData({ ...userData, [e.target.name]: e.target.value })
                }
              />
              <button
                type="button"
                className="text-xl cursor-pointer text-[#52596a]"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <IoMdEye /> : <IoIosEyeOff />}
              </button>
            </div>
          </div>
          <div className="flex justify-end items-center">
            <button className="font-semibold text-base text-[#71d100] cursor-pointer">
              Forget Password?
            </button>
          </div>
          <div className="w-full">
            <button
              type="submit"
              className="font-medium text-xl w-full py-3 text-black bg-[#71d100] cursor-pointer rounded-md capitalize"
            >
              {selectedModal}
            </button>
          </div>
          <div className="flex justify-center items-center text-white">
            <span className="font-semibold text-lg">OR</span>
          </div>
          <div className="flex items-center justify-between flex-wrap">
            {authLinks.map((v, i) => (
              <button
                className="py-3 basis-[100px] gap-3 flex justify-center items-center cursor-pointer bg-[#232832] rounded-xl border border-[#52596a]"
                key={i}
              >
                <img src={v.icon} alt="" />
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  ) : (
    <div className="grid grid-cols-12 gap-5 h-full w-full">
      <div
        className="md:col-span-5 col-span-12 h-full md:max-h-full min-h-[120px] w-full bg-cover bg-no-repeat bg-center flex justify-start items-end py-2 px-3"
        style={{ backgroundImage: `url(${modalImage})` }}
      >
        <div className="bg-[#232832] border border-[#52596a] p-1 rounded-md flex w-[200px] gap-4 items-center">
          <button
            className="font-medium text-basebg-[#15191f] text-[#52596a] transition-colors duration-200 py-2 basis-[50%] rounded-sm cursor-pointer"
            onClick={() => setSelectedModal("login")}
          >
            Login
          </button>
          <button
            className="font-medium text-base transition-colors duration-200 bg-[#71d100] text-black py-2 basis-[50%] rounded-sm cursor-pointer"
            onClick={() => setSelectedModal("register")}
          >
            Register
          </button>
        </div>
      </div>
      <div className="md:col-span-7 col-span-12">
        <form
          className="w-full flex flex-col md:gap-5 gap-4 py-2 px-3 justify-between h-full"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex justify-end items-center">
            <button
              className="cursor-pointer text-2xl text-white"
              onClick={() => setIsModalOpen(false)}
            >
              <IoClose />
            </button>
          </div>
          <div className="flex flex-col gap-3 text-white">
            <h1 className="font-bold md:text-4xl text-3xl">
              <span className="text-[#71d100]">Let’s Create</span> New Account
            </h1>
            <p className="font-medium text-sm text-[#fcfcfcb3]">
              Enter your credentials to active your account
            </p>
          </div>
          <div className="text-[#71d100] flex md:flex-row flex-col items-center gap-2">
            <div className="flex flex-col gap-2 md:basis-[50%] w-full">
              <label htmlFor="fullname" className="font-medium text-sm ms-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullname"
                autoComplete="off"
                className="py-3 px-2 placeholder:text-white border border-[#52596a] rounded-xl bg-transparent outline-none text-sm"
                placeholder="Ex:Baker Davis"
              />
            </div>
            <div className=" text-[#71d100] flex flex-col gap-2 md:basis-[50%] w-full">
              <label htmlFor="email" className="font-medium text-sm ms-2">
                Email Address
              </label>
              <input
                type="text"
                id="email"
                autoComplete="off"
                className="py-3 px-2 placeholder:text-white border border-[#52596a] rounded-xl bg-transparent outline-none text-sm"
                placeholder="Ex:Baker Davis"
              />
            </div>
          </div>

          <div className=" text-[#71d100] flex flex-col gap-2">
            <label htmlFor="phone" className="font-medium text-sm ms-2">
              Phone
            </label>
            <input
              type="number"
              id="phone"
              placeholder="Ex:+1 2121 398979"
              autoComplete="off"
              className="py-3 px-2 placeholder:text-white border border-[#52596a] rounded-xl bg-transparent outline-none text-sm"
            />
          </div>

          <div className="flex md:flex-row flex-col items-center gap-2">
            <div className="text-[#71d100] flex flex-col gap-2 md:basis-[50%] w-full">
              <label htmlFor="password" className="font-medium text-sm ms-2">
                Password
              </label>
              <div className="w-full border border-[#52596a] rounded-xl flex justify-between items-center pe-2">
                <input
                  type={`${showPassword ? "text" : "password"}`}
                  id="password"
                  autoComplete="off"
                  className="py-3 px-2 placeholder:text-white  bg-transparent outline-none grow text-sm"
                  placeholder="Ex:Baker Davis"
                />
                <button
                  className="text-xl cursor-pointer text-[#52596a]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <IoMdEye /> : <IoIosEyeOff />}
                </button>
              </div>
            </div>
            <div className="md:basis-[50%] w-full">
              <div className="text-[#71d100] flex flex-col gap-2">
                <label
                  htmlFor="forgetPassword"
                  className="font-medium text-sm ms-2"
                >
                  Confirm Password
                </label>

                <input
                  type="forgetPassword"
                  id="confirmPassword"
                  autoComplete="off"
                  className="py-3 px-2 border border-[#52596a] rounded-xl placeholder:text-white  bg-transparent outline-none grow text-sm"
                  placeholder="Ex:Baker Davis"
                />
              </div>
            </div>
          </div>
          <div className="">
            <p className="font-medium text-base text-white">
              By registering, you agree to{" "}
              <a className="cursor-pointer" href="#">
                ourTerms & Conditions
              </a>
              ,Privacy and Cookie Policy,and to join our loyalty programme.
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="md:basis-[150px] w-full">
              <button className="font-medium text-xl w-full py-2 text-black bg-[#71d100] cursor-pointer rounded-md capitalize">
                {selectedModal}
              </button>
            </div>
            <span className="font-semibold text-white text-lg lg:grow lg:text-center">
              OR
            </span>
            <div className="flex items-center gap-3 justify-between lg:justify-end md:grow">
              {authLinks.map((v, i) => (
                <button
                  className="py-3 min-[820px]:basis-[100px] sm:basis-[80px] basis-[60px] flex justify-center items-center cursor-pointer bg-[#232832] rounded-xl border border-[#52596a]"
                  key={i}
                >
                  <img src={v.icon} alt="" />
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
