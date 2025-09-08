import bgImg from "../../public/profilePage-images/gettyimages-1855504321-640x640.jpg";
import Avatar from "../../public/GamingPage/GamingSection/avatar-img.png";

const ProfileDetailPage = () => {
  return (
    <div className="flex flex-col gap-4 text-white">
      <div className="flex flex-col gap-1 border-b border-b-white pb-2">
        <h1 className="font-light text-2xl text-[#71d100] uppercase">Profile</h1>
        <h2 className="font-semibold text-3xl">View Profile</h2>
      </div>
      <div className="h-[140px] mb-10">
        <div
          className="bg-no-repeat bg-cover bg-center w-full rounded-xl relative h-full"
          style={{ backgroundImage: `url(${bgImg})` }}
        >
          <div className="absolute -bottom-12 left-[50%] translate-x-[-50%] flex flex-col gap-2 items-center">
            <img
              src={Avatar}
              alt=""
              className="rounded-full object-cover size-[80px] border border-[#71d100]"
            />
            <span className="font-medium text-sm">Profile picture</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex md:flex-row flex-col gap-3 items-center w-full">
          <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
            <label
              htmlFor="fullname"
              className="font-medium text-[#71d100] text-sm"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullname"
              className="w-full py-1 outline-none text-white placeholder:text-white"
              placeholder="Ex:Modified Super Cars"
            />
          </div>
          <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
            <label
              htmlFor="email"
              className="font-medium text-[#71d100] text-sm"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full py-1 outline-none text-white placeholder:text-white"
              placeholder="Ex:Modified Super Cars"
            />
          </div>
        </div>
        <div className="flex md:flex-row flex-col gap-3 items-center w-full">
          <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
            <label
              htmlFor="phone"
              className="font-medium text-[#71d100] text-sm"
            >
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              className="w-full py-1 outline-none text-white placeholder:text-white"
              placeholder="Ex:Modified Super Cars"
            />
          </div>
          <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
            <label
              htmlFor="address"
              className="font-medium text-[#71d100] text-sm"
            >
              Address
            </label>
            <input
              type="text"
              id="address"
              className="w-full py-1 outline-none text-white placeholder:text-white"
              placeholder="Ex:Modified Super Cars"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetailPage;
