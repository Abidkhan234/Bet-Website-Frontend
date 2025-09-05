import { HiMagnifyingGlass } from "react-icons/hi2";
import MenuButton from "../Components/UI/MenuButton";
import { SlDrawer } from "react-icons/sl";
import { useRef } from "react";
import { invitedUser } from "../Constant/data.js";

const category = [
  {
    text: "All Categories",
  },
  {
    text: "Cricket",
  },
  {
    text: "Football",
  },
  {
    text: "Baseball",
  },
];

const CreateBetPage = () => {
  const refFile = useRef(null);

  return (
    <div className="flex flex-col gap-5 pt-35 lg:px-12 px-10">
      <div className="grid grid-cols-12 gap-5">
        <div className="md:col-span-8 col-span-12 flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <h1 className="font-semibold sm:text-5xl text-4xl max-[375px]:text-center text-[#71d100]">
              Create Bet
            </h1>
            <p className="font-medium text-sm text-[#fff] max-w-[1200px] leading-5.5">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
            </p>
          </div>
          <div className="">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl">
              <label
                htmlFor="category"
                className="font-medium text-[#71d100] text-sm"
              >
                Select Category
              </label>
              <div className="text-white">
                <MenuButton
                  items={category}
                  bgColor={"#232832"}
                  textColor={"#b1b1b1"}
                />
              </div>
            </div>
          </div>
          <div className="flex md:flex-row flex-col gap-3 items-center w-full">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="betTitle"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet Title
              </label>
              <input
                type="text"
                id="betTitle"
                className="w-full py-1 outline-none text-white placeholder:text-white"
                placeholder="Ex:Modified Super Cars"
              />
            </div>
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="betTitle"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet Title
              </label>
              <div className="text-white py-0.5">
                <MenuButton
                  items={category}
                  bgColor={"#232832"}
                  textColor={"#b1b1b1"}
                />
              </div>
            </div>
          </div>
          <div className="flex md:flex-row flex-col gap-3 items-center w-full">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="betTitle"
                className="font-medium text-[#71d100] text-sm"
              >
                Winning Criteria
              </label>
              <div className="text-white py-0.5">
                <MenuButton
                  items={category}
                  bgColor={"#232832"}
                  textColor={"#b1b1b1"}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="betTitle"
                className="font-medium text-[#71d100] text-sm"
              >
                Game Type
              </label>
              <div className="text-white py-0.5">
                <MenuButton
                  items={category}
                  bgColor={"#232832"}
                  textColor={"#b1b1b1"}
                />
              </div>
            </div>
          </div>

          <div className="flex md:flex-row flex-col gap-3 items-center w-full">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="betTitle"
                className="font-medium text-[#71d100] text-sm"
              >
                Game Category
              </label>
              <div className="text-white py-0.5">
                <MenuButton
                  items={category}
                  bgColor={"#232832"}
                  textColor={"#b1b1b1"}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="betTitle"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet Amount
              </label>
              <input
                type="text"
                id="betTitle"
                className="w-full py-1 outline-none text-white placeholder:text-white"
                placeholder="Ex:Modified Super Cars"
              />
            </div>
          </div>
          <div className="flex md:flex-row flex-col gap-3 items-center w-full">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="BetStartDate"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet Start Date
              </label>

              <input
                type="date"
                id="BetStartDate"
                className="w-full py-1 outline-none text-white placeholder:text-white"
                placeholder="Ex:Modified Super Cars"
              />
            </div>
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="BetEndDate"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet End Date
              </label>

              <input
                type="date"
                id="BetEndDate"
                className="w-full py-1 outline-none text-white placeholder:text-white"
                placeholder="Ex:Modified Super Cars"
              />
            </div>
          </div>
          <div className="flex  md:flex-row flex-col gap-3 items-center w-full">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="BetStartDate"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet Start Date
              </label>

              <input
                type="time"
                id="BetStartDate"
                className="w-full py-1 outline-none text-white placeholder:text-white"
                placeholder="Ex:Modified Super Cars"
              />
            </div>
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl md:basis-[50%] w-full">
              <label
                htmlFor="BetEndDate"
                className="font-medium text-[#71d100] text-sm"
              >
                Bet End Date
              </label>

              <input
                type="time"
                id="BetEndDate"
                className="w-full py-1 outline-none text-white placeholder:text-white"
                placeholder="Ex:Modified Super Cars"
              />
            </div>
          </div>
          <div className="">
            <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl">
              <label
                htmlFor="category"
                className="font-medium text-[#71d100] text-sm"
              >
                Select Category
              </label>
              <input
                type="text"
                className="font-medium text-sm text-white outline-none py-2 placeholder:text-white"
                placeholder="Enter Description"
              />
            </div>
          </div>
        </div>
        <div className="md:col-span-4 col-span-12 flex flex-col gap-4">
          <div
            className="border border-dashed border-white text-white flex flex-col justify-center items-center h-[250px] w-full cursor-pointer rounded-lg"
            onClick={() => refFile.current.click()}
          >
            <h3 className="text-5xl text-[#1677ff]">
              <SlDrawer />
            </h3>
            <p className="text-center">
              Click or drag file to this area to upload
            </p>
            <input ref={refFile} type="file" className="hidden" />
          </div>
          <div className="w-full">
            <button className="font-medium text-xl text-black  bg-linear-to-r from-[#a2f442] to-[#6cb11d] rounded-xl cursor-pointer w-full py-3">
              Create Bet
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 mt-6">
        <div className="md:col-span-8 col-span-12 flex flex-col gap-3">
          <div className="text-white flex flex-col gap-3">
            <div className="border-b border-[#52596a] pb-2 flex flex-col gap-3">
              <div className="">
                <h2 className="font-semibold text-2xl">Invite Users</h2>
              </div>
              <div className="">
                <div className="flex flex-col gap-1.5 bg-[#232832] border border-[#52596a] py-2 px-3 rounded-xl">
                  <label
                    htmlFor="category"
                    className="font-medium text-[#71d100] text-sm"
                  >
                    Add User
                  </label>
                  <div className="flex justify-between items-center">
                    <input
                      type="text"
                      className="font-medium text-sm text-white outline-none py-2 placeholder:text-white"
                      placeholder="Enter UserName/Email"
                    />
                    <span className="text-xl">
                      <HiMagnifyingGlass />
                    </span>
                  </div>
                </div>
              </div>
              <div className="">
                <div className="flex flex-col gap-4">
                  {invitedUser.map((v, i) => (
                    <div className="flex justify-between items-center" key={i}>
                      <div className="flex gap-3 items-center">
                        <img
                          src={v.avatar}
                          className="size-11 object-cover rounded-full shrink-0"
                          alt=""
                        />
                        <p className="sm:text-base text-sm">{v.name}</p>
                      </div>
                      <div className="">
                        <input type="checkbox" className="size-5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {invitedUser.map((v, i) => (
                <div className="flex justify-between items-center" key={i}>
                  <div className="flex gap-3 items-center">
                    <img
                      src={v.avatar}
                      className="size-11 object-cover rounded-full shrink-0"
                      alt=""
                    />
                    <p className="sm:text-base text-sm">{v.name}</p>
                  </div>
                  <div className="">
                    <input type="checkbox" className="size-5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:block hidden col-span-4"></div>
      </div>
    </div>
  );
};

export default CreateBetPage;
