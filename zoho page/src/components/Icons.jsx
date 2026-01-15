import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  FaRegChartBar,
  FaRegClock,
  FaRegBuilding,
  FaRegUser,
  FaRegFlag,
  FaRegObjectGroup,
  FaRegLightbulb,
  FaRegSmile,
} from "react-icons/fa";
import { motion } from "framer-motion";

const stats = [
  { icon: <FaRegChartBar className="text-pink-600" />, label: "PROJECTS", value: 500, suffix: "+" },
  { icon: <FaRegClock className="text-orange-500" />, label: "YEARS EXPERIENCE", value: 15, suffix: "+" },
  { icon: <FaRegBuilding className="text-yellow-500" />, label: "ENTERPRISES SERVED", value: 180, suffix: "+" },
  { icon: <FaRegUser className="text-green-500" />, label: "ZOHO EXPERTS", value: 30, suffix: "+" },
  { icon: <FaRegFlag className="text-sky-500" />, label: "GLOBAL PRESENCE", value: 3, suffix: "" },
  { icon: <FaRegObjectGroup className="text-purple-500" />, label: "GLOBAL ROLL-OUTS", value: 50, suffix: "+" },
  { icon: <FaRegLightbulb className="text-red-400" />, label: "INDUSTRY EXPERTISE", value: 10, suffix: "+" },
  { icon: <FaRegSmile className="text-indigo-400" />, label: "CUSTOMER RETENTION", value: 90, suffix: "%" },
];

// ✅ Animated Counter Component
const Counter = ({ end, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const duration = 1500;
    const stepTime = Math.max(20, Math.floor(duration / end));

    const interval = setInterval(() => {
      current += 1;
      if (current >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [end]);

  return (
    <h3 className="text-4xl font-bold text-black" aria-label={`${end}${suffix}`}>
      {count}
      {suffix}
    </h3>
  );
};

// ✅ Prop validation

Counter.propTypes = {
  end: PropTypes.number.isRequired,
  suffix: PropTypes.string,
};

Counter.defaultProps = {
  suffix: "",
};

// ✅ Main Stats Icons Section

const Icons = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-8 px-8 py-10 text-center">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.1, y: -10 }}
          className="relative flex flex-col items-start justify-between p-7 bg-gradient-to-br from-red-50 via-orange-50 to-rose-100 border border-gray-200 text-red-700 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300"
        >
          <Counter end={stat.value} suffix={stat.suffix} />
          <p className="mt-1 font-medium text-black">{stat.label}</p>
          <div className="absolute bottom-4 right-4 text-4xl opacity-90" aria-hidden="true">
            {stat.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Icons;
