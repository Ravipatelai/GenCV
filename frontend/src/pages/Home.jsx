import { Link } from "react-router-dom";
import TypewriterText from "../components/TypeWriterText";
import FeatureCard from "../components/FeatureCard";
import Testimonials from "../components/Testimonials";
import VideoDemo from "../components/VideoDemo";
import Footer from "../components/Footer";
import CompanyStack from "../components/CompanyStack";

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-[#f9fafb] dark:bg-[#0D1117]">
<section className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative">
        {/* Blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-[-80px] right-[-80px] w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />

        <h1 className="text-center text-3xl md:text-4xl font-bold mb-10">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
           GenCV — Create Professional Resumes & Cover Letters with AI
          </span>
        </h1>

        <TypewriterText />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 w-full max-w-lg mx-auto">
          <Link to="/resume">
            <button className="w-full bg-[#1F6FEB] hover:bg-[#388bfd]  text-white  px-6 py-3 rounded-xl text-base sm:text-lg font-semibold shadow-md hover:shadow-xl hover:scale-105 duration-300 whitespace-nowrap">
              📝 Build Resume
            </button>
          </Link>
          <Link to="/cover-letter">
            <button className="w-full bg-[#1F6FEB] hover:bg-[#388bfd] text-white px-6 py-3 rounded-xl text-base sm:text-lg font-semibold shadow-md hover:shadow-xl hover:scale-105 duration-300 whitespace-nowrap">
              ✉️ Generate Cover Letter
            </button>
          </Link>
        </div>
      </section>

      <FeatureCard />
      <CompanyStack />
      <VideoDemo />
      <Testimonials />
      <Footer />
    </div>
  );
}
