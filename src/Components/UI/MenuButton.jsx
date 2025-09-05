import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import useUIContext from "../../../Context/UIContext";
import { AnimatePresence, motion } from "motion/react";

const MenuButton = ({ items, bgColor, textColor }) => {
  const [isOpen, setisOpen] = useState(false);

  const { selectedCategory, setSelectedCategory } = useUIContext();

  return (
    <div className="relative w-full">
      <button
        className="w-full font-medium min-[425px]:text-lg text-sm flex items-center justify-between cursor-pointer rounded-xl"
        onClick={() => setisOpen(!isOpen)}
      >
        <span>{selectedCategory}</span>
        <span className="">
          <IoIosArrowDown />
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              y: 20,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: 20,
              opacity: 0,
            }}
          >
            <div
              className={`absolute -bottom-43 left-0 right-0 bg-[${bgColor}] w-full pt-2 rounded-sm`}
            >
              <div className="flex flex-col gap-3">
                {items.map((v, i) => (
                  <button
                    className={`w-full cursor-pointer text-sm font-medium border-b text-[${textColor}] py-1`}
                    key={i}
                    onClick={(e) => {
                      setSelectedCategory(e.target.innerText);
                      setisOpen(false);
                    }}
                  >
                    {v.text}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MenuButton;
