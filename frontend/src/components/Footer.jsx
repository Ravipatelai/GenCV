import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#161B22] border-t border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 py-10 mt-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-sm">
        {/* About Section */}
        <div>
          <h3 className="text-gray-800 dark:text-white font-semibold mb-2">
            AI Resume Builder
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Build professional resumes & cover letters in seconds with AI
            assistance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gray-800 dark:text-white font-semibold mb-2">
            Quick Links
          </h4>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-indigo-600 transition">
                Home
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-gray-800 dark:text-white font-semibold mb-2">
            Connect
          </h4>
          <div className="flex space-x-4">
            <a
              href="https://github.com/ravipatelai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 transition text-lg"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/ravikantkumarai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 transition text-lg"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:rkpg6331@gmail.com"
              className="hover:text-indigo-600 transition text-lg"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="mt-10 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} AI Resume Builder · Built with ❤️ by
        Ravikant Kumar
      </div>
    </footer>
  );
}
