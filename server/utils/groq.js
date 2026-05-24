const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateResponse = async (prompt) => {
  try {
    const res = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
    });

    return res.choices[0]?.message?.content;
  } catch (err) {
    console.error(err);
    return "Error generating response";
  }
};

module.exports = { generateResponse };