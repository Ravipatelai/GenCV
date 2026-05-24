const { generateResponse } = require("../utils/groq");

// ==========================================
// Generate Full Resume
// ==========================================
const generateFullResume = async (req, res) => {
  try {
    const { name, skills, experience } = req.body;

    // Validation
    if (!name || !skills || !experience) {
      return res.status(400).json({
        success: false,
        error: "Please provide all required fields",
      });
    }

    // Skills Fix
    const skillsText = Array.isArray(skills)
      ? skills.join(", ")
      : skills;

    // Smaller Prompt (save Gemini quota)
    const prompt = `
Create a professional resume.

Name: ${name}
Skills: ${skillsText}
Experience: ${experience}

Include:
- Professional Summary
- Skills
- Experience
- Projects
- Education
- Contact Information

Return plain text only.
`;

    const resume = await generateResponse(prompt);

    return res.status(200).json({
      success: true,
      resume,
    });

  } catch (error) {

    console.log("========== RESUME ERROR ==========");
    console.log(error.message);
    console.log("==================================");

    // Gemini quota exceeded
    if (error.status === 429) {
      return res.status(429).json({
        success: false,
        error: "Gemini API quota exceeded. Try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      error: error.message || "Failed to generate resume",
    });
  }
};

// ==========================================
// Generate Cover Letter
// ==========================================
const generateCoverLetter = async (req, res) => {
  try {

    const {
      name,
      position,
      company,
      skills,
      experience,
    } = req.body;

    // Validation
    if (
      !name ||
      !position ||
      !company ||
      !skills ||
      !experience
    ) {
      return res.status(400).json({
        success: false,
        error: "Please provide all required fields",
      });
    }

    // Skills Fix
    const skillsText = Array.isArray(skills)
      ? skills.join(", ")
      : skills;

    // Smaller Prompt
    const prompt = `
Write a professional cover letter.

Name: ${name}
Position: ${position}
Company: ${company}
Skills: ${skillsText}
Experience: ${experience}

Return plain text only.
`;

    const letter = await generateResponse(prompt);

    return res.status(200).json({
      success: true,
      letter,
    });

  } catch (error) {

    console.log("======= COVER LETTER ERROR =======");
    console.log(error.message);
    console.log("==================================");

    // Gemini quota exceeded
    if (error.status === 429) {
      return res.status(429).json({
        success: false,
        error: "Gemini API quota exceeded. Try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      error: error.message || "Failed to generate cover letter",
    });
  }
};

module.exports = {
  generateFullResume,
  generateCoverLetter,
};