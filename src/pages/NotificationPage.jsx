import React from "react";
import { MdArrowBackIosNew } from "react-icons/md";
import { useNavigate } from "react-router";
import { notification } from "../Constant/data";

const NotificationPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-5 text-white">
      <div className="w-full flex justify-between gap-2 items-center border-b border-b-white pb-2">
        <div className="flex flex-col gap-1 text-nowrap">
          <h1 className="font-light text-2xl text-[#71d100] uppercase">
            Profile
          </h1>
          <h2 className="font-semibold text-3xl">Notifications</h2>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="text-start">
          <button
            className="text-lg font-medium bg-[#232832] py-3 px-2 cursor-pointer rounded-xl flex items-center gap-2"
            onClick={() => navigate("/setting")}
          >
            <span>
              <MdArrowBackIosNew />
            </span>{" "}
            Back
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {notification.map((v, i) => (
            <div
              className="flex items-center gap-4 w-full  bg-[#232832] py-3 px-2 rounded-xl"
              key={i}
            >
              <div className="col-span-3 flex justify-center items-center">
                <img src={v.img} alt="" className="size-9 object-cover" />
              </div>
              <div className="col-span-9 flex flex-col gap-1">
                <h5 className="font-semibold text-sm">{v.title}</h5>
                <span className="font-medium text-[12px] text-[#52596a]">
                  {v.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;
