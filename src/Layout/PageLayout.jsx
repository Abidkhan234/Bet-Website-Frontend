import { Outlet } from "react-router";
import Navbar from "../Components/Navabr/Navbar";
import Footer from "../Components/Footer/Footer";

const PageLayout = () => {
  return (
    <div className="">
      <header>
        <Navbar />
      </header>
      <main className="pb-4">
        <Outlet />
      </main>
      <>
        <Footer />
      </>
    </div>
  );
};

export default PageLayout;
