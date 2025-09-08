import { useRef, useState } from "react";
import useUIContext from "../../Context/UIContext";
import { LuCalendarDays } from "react-icons/lu";
import bankIcon from "../../public/profilePage-images/bankinfo-icon.png";
import checkIcon from "../../public/profilePage-images/bankdeatil-check-icon.png";

const stateValues = [
  {
    text: "Persnal Information",
  },
  {
    text: "Bank Details",
  },
];

const PaymentInformationPage = () => {
  const { activeState2, setActiveState2 } = useUIContext();

  return (
    <div className="flex flex-col gap-4 text-white">
      <div className="w-full flex justify-between items-center border-b border-b-white pb-2">
        <div className="flex flex-col gap-1">
          <h1 className="font-light text-2xl text-[#71d100] uppercase">
            Profile
          </h1>
          <h2 className="font-semibold lg:text-3xl sm:text-2xl text-lg">
            Payment Information
          </h2>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          {stateValues.map((v, i) => (
            <button
              className={`${
                activeState2 == i
                  ? "bg-linear-to-r from-[#a2f442] to-[#6cb11d] text-black"
                  : "bg-[#232832]"
              }   font-medium sm:text-[14px] text-[12px] cursor-pointer py-2 px-2.5 rounded-xl`}
              key={i}
              onClick={() => setActiveState2(i)}
            >
              {v.text}
            </button>
          ))}
        </div>
      </div>
      <div className="">
        {activeState2 == 0 ? (
          <PersonalInformationComponenet />
        ) : (
          <BankDetailsComponent />
        )}
      </div>
    </div>
  );
};

export default PaymentInformationPage;

const BankDetailsComponent = () => {
  return (
    <div className="grid grid-cols-12 gap-3">
      <div className="lg:col-span-6 col-span-12">
        <div className="flex justify-between items-center py-3 px-4 bg-linear-to-r from-[#3f4552] to-[#242831] rounded-xl">
          <div className="bg-[#232832] p-3 rounded-xl">
            <img src={bankIcon} alt="" className="" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-medium text-[14px]">Citi Bank</span>
            <span className="font-medium text-[14px]">************** 4567</span>
          </div>
          <div className="">
            <img src={checkIcon} alt="" />
          </div>
        </div>
      </div>
      <div className="lg:col-span-6 col-span-12 flex flex-col gap-4">
        <h2 className="font-semibold text-3xl">Add New Bank</h2>
        <div className=" flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="holdername" className="font-medium text-sm">
            Account Holder Name
          </label>
          <input
            type="text"
            id="holdername"
            className="outline-none font-medium text-sm"
            placeholder="Ex: Davis"
          />
        </div>
        <div className=" flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="holdername" className="font-medium text-sm">
            Account Number
          </label>
          <input
            type="text"
            id="holdername"
            className="outline-none font-medium text-sm"
            placeholder="Ex: 13 Digits Account Number"
          />
        </div>
        <div className=" flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="holdername" className="font-medium text-sm">
            Branch
          </label>
          <input
            type="text"
            id="holdername"
            className="outline-none font-medium text-sm"
            placeholder="Ex: 13 Digits Account Number"
          />
        </div>
        <div className="flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="holdername" className="font-medium text-sm">
            Routing Number
          </label>
          <input
            type="text"
            id="holdername"
            className="outline-none font-medium text-sm"
            placeholder="Ex: 13 Digits Account Number"
          />
        </div>
        <div className="">
          <button className="font-medium text-lg cursor-pointer text-[#000000e0] bg-linear-to-r from-[#a2f442] to-[#6cb11d] py-3 rounded-2xl w-full">
            Submit & Save
          </button>
        </div>
      </div>
    </div>
  );
};

const PersonalInformationComponenet = () => {
  const inputRef = useRef(null);

  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-12 gap-2">
        <div className="lg:col-span-4 col-span-6 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="firstname" className="font-medium text-sm">
            First Name
          </label>
          <input
            type="text"
            id="lastname"
            className="outline-none font-medium text-sm"
            placeholder="Ex: Davis"
          />
        </div>
        <div className="lg:col-span-4 col-span-6 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="lastname" className="font-medium text-sm">
            Last Name
          </label>
          <input
            type="text"
            id="firstname"
            className="outline-none font-medium text-sm"
            placeholder="Ex: Baker"
          />
        </div>
        <div className="lg:col-span-4 col-span-12 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="firstname" className="font-medium text-sm">
            Email Address
          </label>
          <input
            type="email"
            id="firstname"
            className="outline-none font-medium text-sm"
            placeholder="Ex: Baker@gmail.com"
          />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2">
        <div className="lg:col-span-4 col-span-6 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="firstname" className="font-medium text-sm">
            Date of Birth
          </label>
          <div className="flex items-center justify-between">
            <input
              type="date"
              ref={inputRef}
              className=" bg-transparent  outline-none pointer-events-none min-[375px]:text-sm text-[12px]"
            />
            <button
              className="cursor-pointer"
              onClick={() => {
                inputRef.current.showPicker();
                setCount(count + 1);
              }}
            >
              <LuCalendarDays />
            </button>
          </div>
        </div>
        <div className="lg:col-span-4 col-span-6 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="lastname" className="font-medium text-sm">
            State
          </label>
          <input
            type="text"
            id="firstname"
            className="outline-none font-medium text-sm"
            placeholder="Select State"
          />
        </div>
        <div className="lg:col-span-4 col-span-12 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="firstname" className="font-medium text-sm">
            City
          </label>
          <input
            type="email"
            id="firstname"
            className="outline-none font-medium text-sm"
            placeholder="Select City"
          />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2">
        <div className="lg:col-span-4 col-span-6 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="firstname" className="font-medium text-sm">
            Postal Code
          </label>

          <input type="text" className="outline-none" placeholder="446354" />
        </div>
        <div className="lg:col-span-4 col-span-6 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="lastname" className="font-medium text-sm">
            Street
          </label>
          <input
            type="text"
            id="firstname"
            className="outline-none font-medium text-sm"
            placeholder="Select Street"
          />
        </div>
        <div className="lg:col-span-4 col-span-12 flex flex-col gap-3 bg-[#232832] border border-[#52596a] p-2 py-3 rounded-xl">
          <label htmlFor="firstname" className="font-medium text-sm">
            SNN
          </label>
          <input
            type="email"
            id="firstname"
            className="outline-none font-medium text-sm"
            placeholder="Enter Last Digits"
          />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2">
        <div className="lg:col-span-4 col-span-12">
          <button className="font-medium text-lg cursor-pointer text-[#000000e0] bg-linear-to-r from-[#a2f442] to-[#6cb11d] py-3 rounded-2xl w-full">
            Submit & Save
          </button>
        </div>
      </div>
    </div>
  );
};
