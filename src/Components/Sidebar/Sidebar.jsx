import { IoClose } from "react-icons/io5";
import useUIContext from "../../../Context/UIContext";
import Logo from "../../../public/Logo/logo.png";
import { NavLink } from "react-router";

const Sidebar = ({ navLinks }) => {
  const { setToggleSidebar, setIsModalOpen, setSelectedModal, isModalOpen } =
    useUIContext();
  const userName = JSON.parse(localStorage.getItem("userData"));
  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-[#52596a]">
        <div className="mx-2 my-2 flex justify-between items-center">
          <div className="">
            <img src={Logo} className="w-[100px]" alt="" />
          </div>
          <div
            className="text-3xl text-white cursor-pointer"
            onClick={() => setToggleSidebar(false)}
          >
            <IoClose />
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start gap-10 mx-2">
        {navLinks.map((v, i) => (
          <NavLink
            to={v.path}
            className={({ isActive }) =>
              `${isActive ? "text-[#71d100]" : "text-white"}
                  font-medium text-lg relative group hover:text-[#71d100]
                  `
            }
            onClick={() => setToggleSidebar(false)}
            key={i}
          >
            {v.text}
            <span className="group-hover:w-full w-0 h-[2px] absolute bottom-0 left-0 right-0 bg-[#71d100] transition-normal duration-200"></span>
          </NavLink>
        ))}
      </div>
      {userName?.email ? (
        <></>
      ) : (
        <div className=" flex items-center gap-2">
          <button
            className="font-medium text-lg text-white rounded-xl py-1.5 px-5 bg-linear-to-r from-[#a2f442] to-[#6cb11d] cursor-pointer basis-[50%]"
            onClick={() => {
              setIsModalOpen(!isModalOpen);
              setSelectedModal("login");
              setToggleSidebar(false);
            }}
          >
            Login
          </button>
          <button
            className="font-medium text-lg text-[#71d100] rounded-xl py-1.5 px-5 cursor-pointer border border-[#6cb11d] basis-[50%]"
            onClick={() => {
              setIsModalOpen(!isModalOpen);
              setSelectedModal("register");
              setToggleSidebar(false);
            }}
          >
            Register
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
