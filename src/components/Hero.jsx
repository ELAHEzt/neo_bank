import styles from "../style";
import { discount, robot } from "../assets";
import GetStarted from "./GetStarted";

const Hero = () => {
  return (
    <section id="home" className="flex md:flex-row flex-col  justify-start items-start  pt-4 md:pt-2 pb-6">
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
        {/* Discount Banner */}
        <div className="flex  items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-6">
          <img src={discount} alt="discount" className="w-[32px] h-[32px]" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-white">0% Free</span> For{" "}
            <span className="text-white">3 Month</span> Account
          </p>
        </div>

        {/* Main Title */}
        <div className="flex  justify-start items-center w-full mb-4">
          <h1 className="flex-1 font-poppins font-semibold text-white xs:text-[48px] text-[40px] xs:leading-[70px] leading-[60px]  ">
            The Next <span className="sm:block hidden" />{" "}
            <span className="text-gradient">Neo&nbsp;Bank</span>
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0">
            <GetStarted />
          </div>
        </div>

        {/* Subtitle */}
        <h2 className="font-poppins font-semibold xs:text-[46px] text-[52px] text-white xs:leading-[100.8px] leading-[75px] mb-1">
          Payment Method.
        </h2>

        {/* Description */}
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          Online account opening, virtual card and fast money transfer
        </p>
      </div>

      {/* Image and Gradients */}
      <div className={`flex-1 flex ${styles.flexCenter} my-0 md:-mt-12 -mt-6 relative`}>
        <img
          src={robot}
          alt="billing"
          className="w-[100%] h-[100%] relative z-[5]"
        />

        {/* Gradients */}
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
      </div>

      {/* Mobile Version Get Started Button */}
      <div className={`ss:hidden w-full px-4 ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;
