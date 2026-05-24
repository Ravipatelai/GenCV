// const Groq = require("groq-sdk");

// // Initialize Groq client
// const groq = new Groq({
//   apiKey: process.env.GROQ_API_KEY,
// });

// // Generate response function
// const generateResponse = async (prompt) => {
//   try {
//     const chatCompletion = await groq.chat.completions.create({
//       messages: [
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//       model: "llama3-8b-8192",
//     });

//     return chatCompletion.choices[0]?.message?.content || "No response generated";
//   } catch (error) {
//     console.error("Groq API Error:", error.message);
//     return "Error generating response";
//   }
// };

// module.exports = generateResponse;