import { Outlet } from "react-router";
import Navbar from "../Components/Navabr/Navbar";
import Footer from "../Components/Footer/Footer";
import { Toaster } from "react-hot-toast";
import { AnimatePresence, motion } from "motion/react";
import useUIContext from "../../Context/UIContext";
import Modal from "../Modal/Modal";

const PageLayout = () => {
  const { isModalOpen } = useUIContext();
  return (
    <div className="">
      <>
        <Toaster />
      </>

      <header>
        <Navbar />
      </header>

      <main className="pb-4">
        <Outlet />
      </main>
      <>
        <Footer />
      </>
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] w-full md:max-w-[1000px] md:h-full h-[650px] z-50 bg-[#15191f] rounded-xl overflow-auto"
          >
            <Modal />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PageLayout;
