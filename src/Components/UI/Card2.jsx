import useUIContext from "../../../Context/UIContext";
import Avatar from "../../../public/GamingPage/GamingSection/avatar-img.png";
import { LuCalendarDays } from "react-icons/lu";
const Card2 = () => {
  const { activeState } = useUIContext();

  return (
    <div className="bg-linear-to-r from-[#3f4552] to-[#242831] py-3 px-2 rounded-xl flex flex-col gap-2 text-[14px] overflow-x-auto text-nowrap">
      <div className="border-b border-b-[#505867] pb-1 flex justify-between items-center py-2">
        <h4 className="font-semibold">Bet ID: 235896</h4>
        <span className={`${activeState.textColor}`}>
          {activeState.text.includes("Pending Bets")
            ? activeState.text.split(" ")[0]
            : activeState.text}
        </span>
      </div>
      <div className="border-b border-b-[#505867] pb-1 flex justify-between items-center py-2">
        <div className="flex flex-col gap-1">
          <p className="font-light text-[#71d100] text-[14px]">Bet Title</p>
          <span className="font-medium">Nascar Gaming</span>
        </div>
        <div className="flex gap-1 items-center">
          <span className="text-sm">
            <LuCalendarDays />
          </span>
          <span className="text-[#71d100] text-[13px]">25 Mar,16:30-18:30</span>
        </div>
      </div>
      <div className="border-b border-b-[#505867] pb-1 flex justify-between items-center py-2">
        <div className="flex flex-col gap-1 ">
          <span className="text-[#71d100]">Category:</span>
          <span className="font-medium">Gaming</span>
        </div>
        <div className="flex flex-col gap-1 ">
          <span className="text-[#71d100]">Type:</span>
          <span className="font-medium">Private</span>
        </div>
        <div className="flex flex-col gap-1 ">
          <span className="text-[#71d100]">Amount:</span>
          <span className="font-medium">50 coins</span>
        </div>
      </div>
      <div className="flex gap-2 items-center py-2">
        <span className="font-medium text-[#7c8498]">Members:</span>
        <div className="flex items-center">
          <img
            src={Avatar}
            className="rounded-full object-cover size-[30px]"
            alt=""
          />
          <img
            src={Avatar}
            className="rounded-full object-cover size-[30px]"
            alt=""
          />
          <img
            src={Avatar}
            className="rounded-full object-cover size-[30px]"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Card2;
