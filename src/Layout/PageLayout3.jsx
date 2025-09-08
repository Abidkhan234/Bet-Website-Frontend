import { Outlet } from "react-router";
import SidePanel from "../Components/UI/SidePanel";

const PageLayout3 = () => {
  return (
    <div className=" min-h-[100vh] pt-32 lg:px-14 sm:px-10 px-5 flex justify-center items-center">
      <div className="grid w-full grid-cols-12 gap-4">
        <div className="md:col-span-4 col-span-12">
          <SidePanel />
        </div>
        <div className="md:col-span-8 col-span-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PageLayout3;
