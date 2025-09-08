import { NavLink } from "react-router";
import { settingLinks } from "../Constant/data.js";
import { MdArrowForwardIos } from "react-icons/md";

const SettingPage = () => {
  return (
    <div className="text-white flex flex-col gap-5">
      <div className="w-full flex justify-between items-center border-b border-b-white pb-2">
        <div className="flex flex-col gap-1">
          <h1 className="font-light text-2xl text-[#71d100] uppercase">
            Profile
          </h1>
          <h2 className="font-semibold lg:text-3xl sm:text-2xl text-lg">
            Settings
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        {settingLinks.map((v, i) => (
          <div className="col-span-6" key={i}>
            <NavLink to={v.path} className={`w-full`}>
              <button className="flex justify-between items-center cursor-pointer bg-[#232832] p-3 py-4 w-full rounded-xl">
                {v.text}
                <span className="text-lg">
                  <MdArrowForwardIos />
                </span>
              </button>
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingPage;
