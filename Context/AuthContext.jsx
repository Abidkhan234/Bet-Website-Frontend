import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import useUIContext from "./UIContext";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const { setIsModalOpen, user, setUser } = useUIContext();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(userData));
    toast.success("Login Successfully");
    setIsModalOpen(false);
    setUser(userData);
    setUserData({ userName: "", email: "", password: "" });
  };

  return (
    <AuthContext.Provider
      value={{
        userData,
        setUserData,
        handleLogin,
        user,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  return useContext(AuthContext);
};

export default useAuth;
