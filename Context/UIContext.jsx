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
