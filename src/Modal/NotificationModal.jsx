import { NavLink } from "react-router";
import useUIContext from "../../Context/UIContext";
import image from "../../public/Modal-images/alison-towers.png";

const notification = [
  {
    img: image,
    title: "Alison-towers",
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
  },
  {
    img: image,
    title: "Alison-towers",
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
  },
  {
    img: image,
    title: "Alison-towers",
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
  },
];

const NotificationModal = () => {
  const { setIsNotifyModalOpen } = useUIContext();

  return (
    <div className="flex flex-col justify-between gap-4 text-white px-2 h-full">
      <div className="flex justify-between items-center border-b-2 border-[#52596a] pb-2">
        <h3 className="font-semibold text-2xl">Notifications</h3>
        <button
          className="font-medium text-sm text-[#7c8498] cursor-pointer"
          onClick={() => setIsNotifyModalOpen(false)}
        >
          Mark all read
        </button>
      </div>
      <div className="flex flex-col gap-4">
        {notification.map((v, i) => (
          <div className="grid grid-cols-12 gap-2 w-full border-b-2 border-[#52596a] pb-1" key={i}>
            <div className="col-span-3 flex justify-center items-center">
              <img src={v.img} alt="" className="size-9 object-cover" />
            </div>
            <div className="col-span-9 flex flex-col gap-1">
              <h5 className="font-semibold text-sm">{v.title}</h5>
              <span className="font-medium text-[12px] text-[#52596a]">
                {v.description}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center">
        <NavLink to={""} className={`text-[#7c8498] text-sm`}>
          View All Messages
        </NavLink>
      </div>
    </div>
  );
};

export default NotificationModal;
