import React from "react";

const Card = ({
  team1,
  team2,
  team1Score,
  team2Score,
  team1Image,
  team2Image,
  title,
  stadiumName,
  liveTime,
}) => {
  return (
    <div className="w-full h-full flex flex-col gap-2 bg-linear-to-r from-[#3f4552] to-[#242831] py-1.5 rounded-2xl">
      <div className="border-b-2 border-[#000] py-2 px-1">
        <h2 className="text-white font-bold text-lg">{title}</h2>
      </div>
      <div className="text-center">
        <h3 className="font-semibold text-[#f87171] text-lg">{liveTime}</h3>
      </div>
      <div className="flex justify-between items-center px-5">
        <div className="flex flex-col gap-1 items-center">
          <img src={team1Image} alt="" className="size-[30px] object-cover" />
          <span className="text-lg font-medium uppercase">
            {team1}
          </span>
        </div>
        <div className="flex gap-2.5 font-semibold text-2xl items-center">
          <h4>{team1Score}</h4> : <h4>{team2Score}</h4>
        </div>
        <div className="">
          <div className="flex flex-col gap-1 items-center">
            <img src={team2Image} alt="" className="size-[30px] object-cover" />
            <span className="text-lg font-medium uppercase">
              {team2}
            </span>
          </div>
        </div>
      </div>
      <div className="text-center">
        <h2 className="font-medium text-base">{stadiumName}</h2>
      </div>
    </div>
  );
};

export default Card;
