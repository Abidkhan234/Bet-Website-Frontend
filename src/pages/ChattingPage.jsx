import { BsThreeDotsVertical } from "react-icons/bs";
import Avatar from "../../public/GamingPage/GamingSection/avatar-img.png";
import sendIcon from "../../public/Notification/chatscreen-send-icon.png";
import { IoClose } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";

const ChattingPage = () => {
  return (
    <div className=" min-h-[100vh] pt-32 lg:px-14 sm:px-10 px-5 flex justify-center items-center text-white">
      <div className="grid w-full grid-cols-12 gap-2">
        <div className="md:col-span-5 flex flex-col gap-2 col-span-12">
          <div className="bg-[#232832] border border-[#52596A] py-4 px-3 rounded-tl-xl">
            <h1 className="font-semibold  text-3xl">Inbox</h1>
          </div>
          <div className="flex flex-col gap-2 bg-[#232832] border border-[#52596A] py-4 px-3 ">
            <h5 className="font-medium text-lg">Quick Filter</h5>
            <div className="flex gap-3 items-center">
              <button className="font-medium text-sm bg-linear-to-r from-[#a2f442] to-[#6cb11d] py-2 px-4 rounded-xl">
                All
              </button>
              <button className="font-medium text-sm bg-[#15191f] py-2 px-4 rounded-xl">
                Unread Chats
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {[1, 2, 3,4,5,6].map((v, i) => (
              <div
                className="bg-[#232832] border border-[#52596A] py-4 px-3 flex justify-between items-center"
                key={i}
              >
                <div className="flex gap-2 items-center">
                  <img
                    src={Avatar}
                    alt=""
                    className="object-cover size-10 rounded-full"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-medium text-xl">Harry Lington</h3>
                    <span className="text-[] text-sm">18 Participants</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 items-end">
                  <span className="text-sm text-[]">25 May, 2025</span>
                  <button className="text-lg">
                    <BsThreeDotsVertical />
                  </button>
                </div>
              </div>
            ))}
            <div className="bg-[#232832] border border-[#52596A] py-4 px-3 flex justify-between items-center rounded-bl-xl">
              <div className="flex gap-2 items-center">
                <img
                  src={Avatar}
                  alt=""
                  className="object-cover size-10 rounded-full"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-medium text-xl">Harry Lington</h3>
                  <span className="text-[] text-sm">18 Participants</span>
                </div>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="text-sm">25 May, 2025</span>
                <button className="text-lg">
                  <BsThreeDotsVertical />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-7 col-span-12">
          <div className="flex flex-col gap-2">
            <div className="bg-[#232832] border border-[#52596A] py-4 px-3 rounded-tr-xl flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <img
                  src={Avatar}
                  alt=""
                  className="object-cover size-15 rounded-full"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-medium text-xl">Harry Lington</h3>
                  <span className="text-sm">18 Participants</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-2xl">
                  <BsThreeDotsVertical />
                </button>
                <span className="text-2xl">
                  <IoClose />
                </span>
              </div>
            </div>
            <div className="bg-[#232832] border border-[#52596A] py-4 px-3 rounded-tr-xl flex justify-between items-center">
              <div className="flex gap-1 items-center">
                <img
                  src={Avatar}
                  className="object-cover rounded-full  size-10"
                  alt=""
                />
                <img
                  src={Avatar}
                  className="object-cover  rounded-full size-10"
                  alt=""
                />
                <img
                  src={Avatar}
                  className="object-cover rounded-full  size-10"
                  alt=""
                />
                <span className="text-sm font-medium">18 Participants</span>
              </div>
              <div className="">
                <button className="py-2 px-3 cursor-pointer bg-[#15191f] text-white rounded-xl">
                  View Participants
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-5 bg-[#232832] border border-[#52596A] py-4 px-3 rounded-br-xl">
              <div className="bg-[#15191f] py-2 px-3 self-center rounded-lg text-sm">
                15 May, 2025
              </div>
              <div className="w-full lg:flex lg:justify-start">
                <RecieverBox />
              </div>
              <div className="w-full lg:flex lg:justify-end">
                <SenderBox />
              </div>{" "}
              <div className="w-full lg:flex lg:justify-start">
                <RecieverBox />
              </div>
              <div className="w-full lg:flex lg:justify-end">
                <SenderBox />
              </div>
              <div className="w-full flex justify-between items-center bg-[#15191f] border border-[#52596a] rounded-3xl py-3 px-3">
                <button className="cursor-pointer">
                  <FaPlus />
                </button>
                <input type="text" className="grow " placeholder="Type a message..." />
                <button className="cursor-pointer">
                  <img src={sendIcon} alt="" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RecieverBox = () => {
  return (
    <div className="w-full bg-linear-to-r from-[#a2f442] to-[#6cb11d] py-2 px-3 flex flex-col gap-2 lg:max-w-[300px] text-[#15191f] rounded-xl">
      <p className="text-sm font-medium">Amanda Lourence</p>
      <h5 className="font-medium text-sm">
        Lorem Ipsum is simply dummy text of the printing
      </h5>
      <span className="text-[12px]">2:42 pm</span>
    </div>
  );
};

const SenderBox = () => {
  return (
    <div className="w-full bg-[#15191f] py-2 px-3 flex flex-col gap-2 lg:max-w-[300px]  rounded-xl text-white">
      <p className="text-sm font-medium">You</p>
      <h5 className="font-medium text-sm">
        Lorem Ipsum is simply dummy text of the printing
      </h5>
      <span className="text-[12px]">2:42 pm</span>
    </div>
  );
};

export default ChattingPage;
