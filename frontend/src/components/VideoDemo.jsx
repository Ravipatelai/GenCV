import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export default function VideoDemo() {
  const videoRef = useRef(null);
  const { ref, inView } = useInView({ once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay failed:", err);
      });
    }
  }, [inView]);

  return (
    <section className="py-16 px-4 text-center" ref={ref}>
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
        <span className="inline-block align-middle mr-2">📽️</span>
        <span className="inline-block align-middle text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Live Demo
        </span>
      </h2>

      <p className="text-gray-600 dark:text-[#8B949E] mb-6">
        See how quickly you can build a resume using our platform.
      </p>

      {/* <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          className="w-full aspect-video"
          src="https://res.cloudinary.com/dcnqzrwkb/video/upload/v1753263827/genCV_zihjx1.mp4"
          muted
          autoPlay
          playsInline
          loop
          controls={false}
        />
      </div> */}
    </section>
  );
}
