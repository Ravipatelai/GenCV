import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Ritik Raj",
      text: "This tool saved me hours of formatting! My resume looks amazing.",
    },
    {
      name: "Ravi Patel",
      text: "The AI suggestions felt like magic. Got an interview in 3 days!",
    },
    {
      name: "Raushan Kumar",
      text: "Super clean UI, easy export. Cover letter was on point.",
    },
  ];

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "0px 0px -100px 0px" });

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section ref={sectionRef} className="py-16 px-4 text-center">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
        <span className="inline-block align-middle mr-2">💬</span>
        <span className="inline-block align-middle text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Testimonials
        </span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {reviews.map((review, idx) => (
          <motion.div
            key={idx}
            className="bg-white dark:bg-[#161B22] p-6 rounded-xl shadow-md hover:shadow-xl transition text-left"
            custom={idx}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
          >
            <p className="italic text-gray-500 mb-4">"{review.text}"</p>
            <h4 className="font-semibold text-indigo-600">— {review.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
