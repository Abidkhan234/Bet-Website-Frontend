import { NavLink } from "react-router";
import logo from "../../../public/Logo/logo.png";
import { FaBars, FaBell } from "react-icons/fa";
import useUIContext from "../../../Context/UIContext";
import { AnimatePresence, motion } from "motion/react";
import Sidebar from "../Sidebar/Sidebar";
import { links } from "../../Constant/data";
import Modal from "../../Modal/Modal";
import { GoPlus } from "react-icons/go";
import { BiMessageDetail } from "react-icons/bi";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import Avatar from "../../../public/HomPage/Gaming-section/avatar-img.png";
import NotificationModal from "../../Modal/NotificationModal";
import ProfileModal from "../../Modal/ProfileModal";
import { useEffect, useState } from "react";

const Navbar = () => {
  const {
    toggleSidebar,
    setToggleSidebar,
    isModalOpen,
    setIsModalOpen,
    setSelectedModal,
    isNotifyModalOpen,
    setIsNotifyModalOpen,
    profileModalOpen,
    setProfileModalOpen,
  } = useUIContext();

  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      // Determining scroll direction
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 100);
      setIsNotifyModalOpen(false);
      setProfileModalOpen(false);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  const userName = JSON.parse(localStorage.getItem("userData"));

  return (
    <motion.nav
      initial={
        visible
          ? {
              y: "0%",
            }
          : {
              y: "-200%",
            }
      }
      animate={
        visible
          ? {
              y: "0",
            }
          : {
              y: "-200%",
            }
      }
      transition={{
        duration: 0.35,
      }}
      className={`fixed top-0 left-0 right-0 mt-10 z-50`}
    >
      <div className="w-full flex justify-center items-center">
        <div className="flex justify-between items-center py-2 min-[375px]:px-4 px-2.5 border-2 border-[#52596a] rounded-3xl w-full sm:max-w-[94%] max-w-[95%]">
          <div className="shrink-0">
            <img
              src={logo}
              className="max-[374px]:size-[45px] object-contain"
              alt=""
            />
          </div>
          <div className="hidden lg:flex lg:gap-6 xl:gap-8 items-center">
            {links.map((v, i) => (
              <NavLink
                to={v.path}
                className={({ isActive }) =>
                  `${isActive ? "text-[#71d100]" : "text-white group"}
                  font-medium text-lg relative hover:text-[#71d100] transition-colors duration-200
                  `
                }
                key={i}
              >
                {v.text}
                <span className="group-hover:w-full w-0 h-[2px] absolute bottom-0 left-0 right-0 bg-[#71d100] transition-normal duration-200"></span>
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {userName?.email ? (
              <div className="flex min-[430px]:gap-3 gap-1.5 items-center">
                <div className="text-lg bg-[#fff] text-[#15191f] p-2 md:rounded-xl rounded-full">
                  <NavLink to={""} className={``}>
                    <BiMessageDetail />
                  </NavLink>
                </div>
                <div className="text-lg bg-[#fff] text-[#15191f] p-2 md:rounded-xl rounded-full">
                  <NavLink to={""} className={``}>
                    <HiOutlineMagnifyingGlass />
                  </NavLink>
                </div>
                <div className="">
                  <button
                    className="text-base cursor-pointer bg-[#fff] text-[#15191f] p-2 md:rounded-xl rounded-full"
                    onClick={() => setIsNotifyModalOpen(!isNotifyModalOpen)}
                  >
                    <FaBell />
                  </button>
                </div>

                <div className="shrink-0 flex items-center">
                  <button
                    className="cursor-pointer"
                    onClick={() => setProfileModalOpen(!profileModalOpen)}
                  >
                    <img
                      src={Avatar}
                      className="size-8 object-cover rounded-full"
                      alt=""
                    />
                  </button>
                </div>

                <div className="">
                  <NavLink
                    className={`font-medium text-lg text-black  bg-linear-to-r from-[#a2f442] to-[#6cb11d] md:rounded-xl rounded-full flex items-center gap-2 md:py-1.5 md:px-1 p-1.5`}
                    to={"/create-bet"}
                  >
                    <span className="text-xl">
                      <GoPlus />
                    </span>
                    <span className="md:inline hidden">Create Bet</span>
                  </NavLink>
                </div>
              </div>
            ) : (
              <div className="lg:flex hidden gap-5 items-center">
                <button
                  className="font-medium text-lg text-white rounded-2xl py-1.5 px-5 bg-linear-to-r from-[#a2f442] to-[#6cb11d] cursor-pointer md:block hidden"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
                    setSelectedModal("login");
                  }}
                >
                  Login
                </button>
                <button
                  className="font-medium text-lg text-[#71d100] rounded-2xl py-1.5 px-5 cursor-pointer hover:bg-linear-to-r from-[#a2f442] to-[#6cb11d] border border-[#6cb11d] md:block hidden transition-colors duration-200 hover:text-white"
                  onClick={() => {
                    setIsModalOpen(!isModalOpen);
                    setSelectedModal("register");
                  }}
                >
                  Register
                </button>
              </div>
            )}
            <button
              className="md:text-2xl sm:text-xl text-lg py-2 md:px-4 px-2 bg-linear-to-r from-[#a2f442] to-[#6cb11d] rounded-xl cursor-pointer lg:hidden"
              onClick={() => setToggleSidebar(!toggleSidebar)}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toggleSidebar && (
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full h-full max-w-[400px] bg-black z-30 py-6"
          >
            <Sidebar navLinks={links} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] w-full md:max-w-[1000px] md:h-full h-[650px] z-20 bg-[#15191f] rounded-xl overflow-auto"
          >
            <Modal />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isNotifyModalOpen && (
          <motion.div
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed top-28 sm:right-50 min-[480px]:right-25 min-[420px]:right-15 min-[400px]:right-10 min-[380px]:right-5 size-10 py-3 w-full max-w-[350px] h-full max-h-[350px] rounded-xl bg-[#0f1216] border border-[#232832]"
          >
            <NotificationModal />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {profileModalOpen && (
          <motion.div
            initial={{
              y: 20,
              x: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              x: 0,
              opacity: 1,
            }}
            exit={{ y: 20, x: 20, opacity: 0 }}
            className="fixed top-28 sm:right-40 min-[480px]:right-25 min-[420px]:right-15 min-[400px]:right-10 min-[380px]:right-5 size-10 py-3 w-full max-w-[320px] h-max rounded-xl bg-[#0f1216] border border-[#232832]"
          >
            <ProfileModal />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
