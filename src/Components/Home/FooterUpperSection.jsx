import bgImage from "../../../public/HomPage/Footer-Upper-Section/footer-upper-bg-BFzh-unK.png";

const FooterUpperSection = () => {
  return (
    <section
      className="w-full h-full bg-cover bg-center bg-no-repeat lg:px-24 px-10 py-8 relative flex justify-center items-center min-h-[70vh]"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="flex flex-col gap-2 text-center items-center relative text-white z-20">
        <h1 className="font-semibold sm:text-5xl text-4xl">JOIN US FOR THE</h1>
        <h2 className="font-semibold text-3xl text-[#71d100]">
          BEST BETTING EXPERIENCE!
        </h2>
        <div className="flex gap-4 items-center text-white z-20">
          <button className="font-medium text-lg text-white rounded-2xl py-1.5 px-5 bg-linear-to-r from-[#a2f442] to-[#6cb11d] cursor-pointer md:block hidden">
            Login
          </button>
          <button className="font-medium text-lg text-[#71d100] rounded-2xl py-1.5 px-5 cursor-pointer hover:bg-linear-to-r from-[#a2f442] to-[#6cb11d] border border-[#6cb11d] md:block hidden transition-colors duration-200 hover:text-white">
            Register
          </button>
        </div>
      </div>
      <div
        className="absolute inset-0 bg-[#15191f] opacity-50"
        style={{ zIndex: 1 }}
      ></div>
    </section>
  );
};

export default FooterUpperSection;
