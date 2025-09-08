import React from "react";
import Card2 from "../Components/UI/Card2";
import { LuCalendarDays } from "react-icons/lu";

const EarningWalletPage = () => {
  const inputRef = React.useRef(null);

  return (
    <div className="flex flex-col gap-4 text-white">
      <div className="w-full flex justify-between gap-2 items-center border-b border-b-white pb-2">
        <div className="flex flex-col gap-1">
          <h1 className="font-light text-2xl text-[#71d100] uppercase">
            Profile
          </h1>
          <h2 className="font-semibold md:text-3xl sm:text-2xl min-[450px]:text-xl text-sm">My Earnings & Wallet</h2>
        </div>
        <div className="flex gap-2 items-center border border-[#52596a] rounded-xl p-2">
          <input
            type="date"
            ref={inputRef}
            className=" bg-transparent  outline-none pointer-events-none"
          />
          <button
            className="cursor-pointer"
            onClick={() => inputRef.current.showPicker()}
          >
            <LuCalendarDays />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 w-full lg:flex-nowrap flex-wrap">
        <div className="bg-linear-to-r from-[#aa80f9] to-[#6165d7] py-2 px-3 lg:basis-[50%] basis-full rounded-xl flex flex-col gap-2">
          <h5 className="font-medium text-xl">Available Coins</h5>
          <h2 className="font-semibold text-4xl">28,53 Coins</h2>
          <button className="w-full border border-white bg-[#ffffff26] py-2 rounded-xl cursor-pointer">
            Buy Coins
          </button>
        </div>
        <div className=" bg-linear-to-r from-[#a2f442] to-[#6cb11d] py-2 px-3 lg:basis-[50%] basis-full text-[#15191f] rounded-xl flex flex-col gap-2 relative">
          <div className="absolute top-2 min-[375px]:right-2 right-0">
            <button className="font-medium min-[375px]:text-sm text-[12px] border rounded-full p-1 cursor-pointer">
              Cash Out History
            </button>
          </div>
          <h5 className="font-medium min-[375px]:text-xl text-lg">Current Balance</h5>
          <h2 className="font-semibold text-4xl">$28,530,470</h2>
          <button className="w-full border border-white bg-[#ffffff26] py-2 rounded-xl cursor-pointer">
            Buy Coins
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 w-full lg:flex-nowrap flex-wrap">
        <div className="flex flex-col gap-3 lg:basis-[50%] basis-full">
          <h1 className="font-semibold text-3xl">History</h1>
          {[1, 2, 3, 4].map((_, i) => (
            <div
              className="bg-linear-to-r from-[#3f4552] to-[#242831] py-2 px-3 rounded-2xl flex justify-between items-center text-[13px]"
              key={i}
            >
              <div className="flex flex-col gap-2">
                <span className="font-medium  text-[#71d100]">Date</span>
                <span className="text-white font-medium">23 June, 2023</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-medium  text-[#71d100]">Coins</span>
                <span className="text-white font-medium">250</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-medium  text-[#71d100]">Amount</span>
                <span className="text-white font-medium">$185.00</span>
              </div>
            </div>
          ))}
          <div className="w-full ">
            <button className="bg-[#ffffff26] border border-[#ffffff] w-full py-2 rounded-xl cursor-pointer">
                View More
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:basis-[50%] basis-full">
          <h1 className="font-semibold text-3xl">Transaction</h1>
          {[1, 2, 3, 4].map((_, i) => (
            <div
              className="bg-linear-to-r from-[#3f4552] to-[#242831] py-2 px-3 rounded-2xl flex justify-between items-center text-[13px]"
              key={i}
            >
              <div className="flex flex-col gap-2">
                <span className="font-medium  text-[#71d100]">Date</span>
                <span className="text-white font-medium">23 June, 2023</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-medium  text-[#71d100]">Bet ID</span>
                <span className="text-white font-medium">123465</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-medium  text-[#71d100]">Coins</span>
                <span className="text-white font-medium">585</span>
              </div>
            </div>
          ))}
          <div className="w-full ">
            <button className="bg-[#ffffff26] border border-[#ffffff] w-full py-2 rounded-xl cursor-pointer">
                View More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningWalletPage;
