import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedItem, setSelectedItem] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedModal, setSelectedModal] = useState("login");
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [activeState, setActiveState] = useState({
    text: "Pending",
    textColor: "text-[#fdbf21]",
  });
  const [activeState2, setActiveState2] = useState(0);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("userData")) || null
  );

  return (
    <UIContext.Provider
      value={{
        toggleSidebar,
        setToggleSidebar,
        selectedCategory,
        setSelectedCategory,
        selectedItem,
        setSelectedItem,
        isModalOpen,
        setIsModalOpen,
        selectedModal,
        setSelectedModal,
        isNotifyModalOpen,
        setIsNotifyModalOpen,
        profileModalOpen,
        setProfileModalOpen,
        activeState,
        setActiveState,
        activeState2,
        setActiveState2,
        user,
        setUser,
      }}
    >
      {children}
    </UIContext.Provider>
  );
};

const useUIContext = () => {
  return useContext(UIContext);
};

export default useUIContext;
