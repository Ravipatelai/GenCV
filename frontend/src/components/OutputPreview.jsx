import { useRef } from "react";
import html2pdf from "html2pdf.js";
import { toast } from "react-toastify";

const OutputPreview = ({ summary }) => {
  const pdfRef = useRef();

  const handleDownload = async () => {
    if (!pdfRef.current) {
      console.error("PDF target element (pdfRef.current) is not available.");
      return;
    }

    const opt = {
      margin: 0.5,
      filename: "Resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: true,
      },
      jsPDF: {
        unit: "in",
        format: "letter",
        orientation: "portrait",
      },
    };

    try {
      await html2pdf().set(opt).from(pdfRef.current).save();
      toast.success("📄 Resume PDF generated successfully!");
    } catch (error) {
      console.error("❌ Error generating PDF:", error);
      toast.error("Failed to generate PDF. Please check the console.");
    }
  };

  return (
    <div className="mt-8">
      <div
        ref={pdfRef}
        className="p-6 rounded-xl border border-gray-300 dark:border-gray-600 shadow-lg dark:shadow-black text-black dark:text-gray-100 bg-white dark:bg-neutral-900 whitespace-pre-wrap"
      >
        <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-4">
          📄 Resume
        </h2>
        <p>{summary}</p>
      </div>

      <button
        onClick={handleDownload}
        className="mt-4 bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800 text-white font-semibold px-6 py-2 rounded-lg transition"
      >
        ⬇️ Download as PDF
      </button>
    </div>
  );
};

export default OutputPreview;
