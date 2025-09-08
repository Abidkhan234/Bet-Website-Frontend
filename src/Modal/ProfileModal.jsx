import { NavLink } from "react-router";
import Avatar from "../../public/HomPage/Gaming-section/avatar-img.png";
import { IoIosArrowForward } from "react-icons/io";
import { profileItems } from "../Constant/data";
import useUIContext from "../../Context/UIContext";

const ProfileModal = () => {
  const { setProfileModalOpen, setIsNotifyModalOpen } = useUIContext();

  return (
    <div className="flex flex-col gap-3.5 px-3">
      <div className="">
        <NavLink
          to={"/profile-details"}
          className={`flex gap-4 items-center border-b-2 pb-2 border-white`}
          onClick={() => {
            setProfileModalOpen(false);
            setIsNotifyModalOpen(false);
          }}
        >
          <div className="">
            <img
              src={Avatar}
              className="size-[80px] object-cover rounded-full"
              alt=""
            />
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="font-semibold text-xl text-white">Harry Lington</h2>
            <span className="font-medium text-base text-[#ffffff80]">
              View Profile
            </span>
          </div>
        </NavLink>
      </div>
      <div className="flex flex-col gap-3">
        {profileItems.map((v, i) => (
          <NavLink
            key={i}
            to={v.path}
            className="bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl flex justify-between items-center text-white"
            onClick={() => {
              setProfileModalOpen(false);
              setIsNotifyModalOpen(false);
            }}
          >
            <div className="flex items-center gap-3">
              <img src={v.icon} alt="" />
              <span>{v.text}</span>
            </div>
            <div className="text-lg">
              <IoIosArrowForward />
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default ProfileModal;
