import useUIContext from "../../Context/UIContext";
import Card2 from "../Components/UI/Card2";

const stateValues = [
  {
    text: "Pending Bets",
  },
  {
    text: "In Progress",
  },
  {
    text: "Completed",
  },
];

const MyBetsPage = () => {
  const { activeState, setActiveState } = useUIContext();

  const handleActiveState = (value) => {
    if (value.includes("Completed")) {
      return setActiveState({ text: value, textColor: "text-[#71d100]" });
    }
    if (value.includes("In Progress")) {
      return setActiveState({ text: value, textColor: "text-[#54a4fe]" });
    }
    return setActiveState({
      text: "Pending",
      textColor: "text-[#fdbf21]",
    });
  };

  return (
    <div className="flex flex-col gap-4 text-white">
      <div className="w-full flex justify-between gap-2 items-center border-b border-b-white pb-2">
        <div className="flex flex-col gap-1 text-nowrap">
          <h1 className="font-light text-2xl text-[#71d100] uppercase">
            Profile
          </h1>
          <h2 className="font-semibold text-3xl">My Bet</h2>
        </div>
        <div className="flex gap-2 items-center flex-wrap max-[455px]:justify-end">
          {stateValues.map((v, i) => (
            <button
              className={`${
                v.text.includes(activeState.text)
                  ? "bg-linear-to-r from-[#a2f442] to-[#6cb11d] text-black"
                  : "bg-[#232832]"
              }   font-medium sm:text-[14px] text-[12px] cursor-pointer py-2 px-2.5 rounded-3xl`}
              key={i}
              onClick={() => handleActiveState(v.text)}
            >
              {v.text}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        {[1, 2, 3, 4, 5, 6].map((_, i) => (
          <div
            className="lg:col-span-6 md:col-span-12 sm:col-span-6 col-span-12"
            key={i}
          >
            <Card2 />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBetsPage;
