import { useState, useRef } from "react";
import axios from "axios";
import OutputPreview from "../components/CoverLetterOutput";
import { toast } from "react-toastify";
import ClipLoader from "react-spinners/ClipLoader";

function CoverLetterForm() {
  const [form, setForm] = useState({
    name: "",
    position: "",
    company: "",
    skills: "",
    experience: "",
  });

  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const outputRef = useRef();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLetter(""); // Clear old letter

    try {
      const payload = {
        ...form,
        skills: form.skills.split(",").map((s) => s.trim()),
      };
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/generate-coverletter`,
        payload
      );
      setLetter(res.data.letter);
      toast.success("✅ Cover letter generated successfully");

      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 429) {
        toast.error("🚫 Daily limit reached. Try again tomorrow.");
      } else {
        toast.error("❌ Failed to generate cover letter. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="shadow-md p-6 border rounded-2xl mt-8 space-y-4 
        border-indigo-400 dark:border-violet-400 
        bg-white dark:bg-zinc-900"
      >
        <h2 className="text-2xl font-bold text-center mb-4 
        text-indigo-700 dark:text-violet-400">
          ✉️ Generate Cover Letter
        </h2>

        <input
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-zinc-800 
          text-black dark:text-white border-gray-300 dark:border-zinc-700"
          required
        />
        <input
          name="position"
          placeholder="Position (e.g., Frontend Developer)"
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-zinc-800 
          text-black dark:text-white border-gray-300 dark:border-zinc-700"
          required
        />
        <input
          name="company"
          placeholder="Company Name"
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-zinc-800 
          text-black dark:text-white border-gray-300 dark:border-zinc-700"
          required
        />
        <input
          name="skills"
          placeholder="Skills (comma-separated)"
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-zinc-800 
          text-black dark:text-white border-gray-300 dark:border-zinc-700"
          required
        />
        <textarea
          name="experience"
          placeholder="Experience Summary"
          rows={4}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-white dark:bg-zinc-800 
          text-black dark:text-white border-gray-300 dark:border-zinc-700"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 dark:bg-violet-600 
          text-white w-full py-2 rounded hover:bg-indigo-700 dark:hover:bg-violet-700 
          flex justify-center items-center transition"
        >
          {loading ? (
            <ClipLoader color="#fff" size={20} />
          ) : (
            "🧠 Generate Cover Letter"
          )}
        </button>
      </form>

      {letter && (
        <div ref={outputRef} className="mt-8">
          <OutputPreview letter={letter} />
        </div>
      )}
    </div>
  );
}

export default CoverLetterForm;
