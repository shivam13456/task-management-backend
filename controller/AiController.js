const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateDescription = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res
        .status(400)
        .json({ success: false, message: "Title is required" });
    }
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Generate a one-line, clear, and action-oriented task description for a To-Do app task titled "${title}". 
    It should sound like a daily task, not a report or document.`,
        },
      ],
    });

    const aiDescription = completion.choices[0].message.content.trim();
    return res.status(200).json({ success: true, description: aiDescription });
  } catch (error) {
    console.log("Error while generating description:", error);
    return res
      .status(500)
      .json({ success: false, message: "Error while generating description" });
  }
};

module.exports = {
  generateDescription,
};
