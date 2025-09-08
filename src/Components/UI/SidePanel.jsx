import { IoIosArrowForward } from "react-icons/io";
import { NavLink, useNavigate } from "react-router";
import { profileItems } from "../../Constant/data.js";
import Avatar from "../../../public/GamingPage/GamingSection/avatar-img.png";
import toast from "react-hot-toast";
import icon from "../../../public/Modal-images/logout-icon.png";
import useUIContext from "../../../Context/UIContext.jsx";

const SidePanel = () => {
  const navigate = useNavigate();
  const { setUser } = useUIContext();
  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logout Successfully");
    setUser(null);
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-3.5 px-3 bg-[#232832] rounded-xl py-3">
      <div className="flex gap-2 items-center border-b border-b-white pb-2">
        <div className="shrink-0">
          <img
            src={Avatar}
            className="size-[80px] object-cover rounded-full"
            alt=""
          />
        </div>
        <div className="flex flex-col gap-3 h-full">
          <h2 className="font-semibold text-xl text-white">Harry Lington</h2>
          <NavLink
            to={"/profile-details"}
            className="font-medium text-base text-[#ffffff80] w-max"
          >
            View Profile
          </NavLink>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {profileItems.map((v, i) => (
          <NavLink
            key={i}
            to={v.path}
            className={({ isActive }) =>
              `${
                isActive
                  ? "bg-linear-to-r from-[#a2f442] to-[#6cb11d] text-black"
                  : "bg-[#15191f] text-white "
              } border border-[#52596a] py-2 lg:px-3 px-2 rounded-xl flex justify-between items-center lg:text-base text-sm `
            }
            onClick={() => {
              setProfileModalOpen(false);
              setIsNotifyModalOpen(false);
            }}
          >
            <div className="flex items-center lg:gap-3 gap-2">
              <img src={v.icon} alt="" />
              <span>{v.text}</span>
            </div>
            <div className="text-lg">
              <IoIosArrowForward />
            </div>
          </NavLink>
        ))}
        <button
          className=" border border-[#52596a] bg-[#15191f] text-white  py-2 lg:px-3 px-2 rounded-xl flex justify-between items-center lg:text-base text-sm cursor-pointer"
          onClick={() => handleLogout()}
        >
          <div className="flex items-center lg:gap-3 gap-2">
            <img src={icon} alt="" />
            <span>Logout</span>
          </div>
          <div className="text-lg">
            <IoIosArrowForward />
          </div>
        </button>
      </div>
    </div>
  );
};

export default SidePanel;
