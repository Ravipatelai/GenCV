import React, { useState } from "react";
import {
  FaGoogle,
  FaMicrosoft,
  FaAmazon,
  FaFacebook,
  FaApple,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPaypal,
  FaSpotify,
  FaSlack,
  FaDropbox,
} from "react-icons/fa";
import {
  SiNetflix,
  SiAdobe,
  SiIntel,
} from "react-icons/si";
import { motion } from "framer-motion";

const companies = [
  { name: "Google", icon: <FaGoogle style={{ color: "#4285F4" }} /> },
  { name: "Microsoft", icon: <FaMicrosoft style={{ color: "#737373" }} /> },
  { name: "Amazon", icon: <FaAmazon style={{ color: "#FF9900" }} /> },
  { name: "Facebook", icon: <FaFacebook style={{ color: "#0866FF" }} /> },
  { name: "Apple", icon: <FaApple style={{ color: "#000" }} /> },
  { name: "GitHub", icon: <FaGithub style={{ color: "#333" }} /> },
  { name: "LinkedIn", icon: <FaLinkedin style={{ color: "#0077B5" }} /> },
  { name: "Twitter", icon: <FaTwitter style={{ color: "#1DA1F2" }} /> },
  { name: "Netflix", icon: <SiNetflix style={{ color: "#E50914" }} /> },
  { name: "Adobe", icon: <SiAdobe style={{ color: "#FF0000" }} /> },
  { name: "PayPal", icon: <FaPaypal style={{ color: "#003087" }} /> },
  { name: "Intel", icon: <SiIntel style={{ color: "#0071C5" }} /> },
  { name: "Spotify", icon: <FaSpotify style={{ color: "#1DB954" }} /> },
  { name: "Slack", icon: <FaSlack style={{ color: "#4A154B" }} /> },
  { name: "Dropbox", icon: <FaDropbox style={{ color: "#0061FF" }} /> },
];

function MarqueeRow({ items, paused, setPaused, animationName }) {
  return (
    <div
      className="relative flex items-center overflow-hidden w-full h-20 cursor-pointer"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex items-center gap-10"
        style={{
          animation: `${animationName} 50s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {[...items, ...items].map((company, idx) => (
          <div
            key={idx}
            className="text-4xl hover:scale-110 transition-transform duration-300"
            title={company.name}
          >
            {company.icon}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CompanyStack() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto my-16 px-4">
    <motion.h2
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="text-center text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-10"
>
  Trusted by Top Tech Companies
</motion.h2>


      <MarqueeRow
        items={companies}
        paused={paused}
        setPaused={setPaused}
        animationName="marquee"
      />

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </div>
  );
}
