import { stats } from "../constants";
import styles from "../style";

const Stats = () => (
  <section className={`${styles.flexCenter} flex-row flex-wrap sm:mb-20 mb-6`}>
    {stats.map((stat) => (
      <div
        key={stat.id}
        className={"flex-1 flex justify-start items-center m-3 text-left"}
      >
        <h4 className="font-poppins font-semibold xs:text-[36px] text-[28px] text-white tracking-wide">
          {stat.value}
        </h4>

        <p className="font-poppins text-[15px] xs:text-[18px] text-dimWhite ml-3">
          {stat.title}
        </p>
      </div>
    ))}
  </section>
);

export default Stats;
