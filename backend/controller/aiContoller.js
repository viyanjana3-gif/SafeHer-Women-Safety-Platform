import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

export const askGemini = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (
            !title ||
            typeof title !== "string" ||
            !description ||
            typeof description !== "string" ||
            !title.trim() ||
            !description.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide task title and description"
            });
        }

        const prompt = `
            Summarize the following incident report clearly and briefly.

            Title: ${title.trim()}
            Description: ${description.trim()}

            Provide a short summary in simple language.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        const answer = sanitizeOutput(response.text || "");

        return res.status(200).json({
            success: true,
            summary: answer
        });

    } catch (error) {
        console.error("Gemini error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to generate AI summary"
        });
    }
};