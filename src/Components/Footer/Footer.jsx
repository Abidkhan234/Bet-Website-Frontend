import { links } from "../../Constant/data.js";
import Logo from "../../../public/Footer/footer-logo.png";
import { NavLink } from "react-router";

const socialLinks = [
  {
    text: "Facebook",
    path: "",
  },
  {
    text: "Instagram",
    path: "",
  },

  {
    text: "Twitter",
    path: "",
  },
  {
    text: "Youtube",
    path: "",
  },
];

const Footer = () => {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-12 gap-5 lg:px-24 px-10 py-8 text-white w-full">
        <div className="lg:col-span-4 md:col-span-5 sm:col-span-6 col-span-12 max-[660px]:items-center max-[660px]:text-center flex flex-col gap-4">
          <div className="">
            <img src={Logo} alt="" className="size-[80px]" />
          </div>
          <p className="font-medium text-sm">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy.
          </p>
        </div>
        <div className="flex flex-col lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-12 max-[660px]:items-center max-[660px]:text-center gap-2">
          <h2 className="font-bold text-xl">Links</h2>
          <div className="flex flex-col gap-3">
            {links.map((v, i) => (
              <NavLink
                className={({ isActive }) => `text-sm`}
                to={v.path}
                key={i}
              >
                {v.text}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-12 max-[660px]:items-center max-[660px]:text-center  flex flex-col gap-2">
          <h2 className="font-bold text-xl">Follow</h2>
          <div className="flex flex-col gap-3">
            {socialLinks.map((v, i) => (
              <NavLink
                className={({ isActive }) => `text-sm`}
                to={v.path}
                key={i}
              >
                {v.text}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 md:col-span-5 sm:col-span-6 col-span-12 max-[660px]:items-center max-[660px]:text-center flex flex-col gap-2">
          <h2 className="font-medium text-xl">Location</h2>
          <p className="font-medium text-sm">
            6225 N. State Highway 161, Suite 300, Irving, Texas 75038
          </p>
        </div>
      </div>
      <div className="lg:grid flex flex-col gap-2 justify-center items-center grid-cols-12 w-full py-2">
        <div className="col-span-4"></div>
        <div className="col-span-4 text-center">
          <p className="font-medium text-sm text-[#ffffff80]">All Rights Reserved by @ Bet for Thrill 2025</p>
        </div>
        <div className="col-span-4 text-center">
          <p className="font-medium text-sm text-[#ffffff80]">Terms & Conditions Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
