import { motion } from "framer-motion";
import { FaMagic, FaEdit, FaRocket } from "react-icons/fa";

// Animation variants
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { x: -50, opacity: 0 },
  show: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Static Tailwind color class map
const colorMap = {
  indigo: {
    text: "text-indigo-500",
    bg: "bg-indigo-500",
    border: "hover:border-indigo-500",
  },
  pink: {
    text: "text-pink-500",
    bg: "bg-pink-500",
    border: "hover:border-pink-500",
  },
  yellow: {
    text: "text-yellow-500",
    bg: "bg-yellow-500",
    border: "hover:border-yellow-500",
  },
};

export default function FeatureCard() {
  const features = [
    {
      title: "Smart Suggestions",
      desc: "Get role-based resume & cover letter suggestions powered by AI.",
      icon: FaMagic,
      color: "indigo",
    },
    {
      title: "Export to PDF",
      desc: "Download your polished resume or cover letter instantly in PDF format.",
      icon: FaRocket,
      color: "pink",
    },
    {
      title: "Easy Customization",
      desc: "Soon you’ll be able to edit sections, rearrange content, and fully personalize your documents.",
      icon: FaEdit,
      color: "yellow",
      comingSoon: true,
    },
  ];

  return (
    <section className="py-16 px-4 text-center ">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-10">
        ✨ Features
      </h2>

      <motion.div
        className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {features.map((f, i) => {
          const Icon = f.icon;
          const color = colorMap[f.color];

          return (
            <motion.div
              key={i}
              variants={cardVariants}
              className={`group relative bg-white dark:bg-[#161B22] p-6 rounded-xl shadow-md hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-1 border-b-4 border-transparent ${color.border} overflow-hidden`}
            >
              {/* Bottom border grow animation */}
              <span
                className={`absolute bottom-0 left-0 h-1 w-0 ${color.bg} transition-all duration-300 group-hover:w-full`}
              ></span>

              <div className="relative z-10">
                <Icon
                  className={`${color.text} text-3xl mb-3 ${
                    f.comingSoon ? "animate-pulse" : ""
                  }`}
                />
                <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-[#E6EDF3] flex justify-center items-center gap-2">
                  {f.title}
                  {f.comingSoon && (
                    <span className="text-xs bg-yellow-100  text-yellow-800 px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </h3>
                <p className="text-gray-500 dark:text-[#8B949E]">{f.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
