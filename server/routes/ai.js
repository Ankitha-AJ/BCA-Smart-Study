const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

router.post("/important-topics", async (req, res) => {
    try {
        const { semester, subjectName, subjectCode, units } = req.body;

        if (!subjectName || !Array.isArray(units) || units.length === 0) {
            return res.status(400).json({
                message: "Subject and syllabus are required."
            });
        }

        const prompt = `
You are an expert BCA exam preparation assistant.

Analyze the following syllabus.

Semester: ${semester}
Subject: ${subjectName}
Subject Code: ${subjectCode}

Syllabus:
${JSON.stringify(units)}

Identify important topics and classify them into:

HIGH PRIORITY
MEDIUM PRIORITY
BASIC PRIORITY

For every topic:
- Mention its unit.
- Give a short reason for its priority.
- Keep explanations simple.

Include topics from all units.
Do not invent topics.
Do not guarantee exam questions.
Do not claim previous-year trends without question papers.

End with a short study plan.
`;

        const response = await client.responses.create({
            model: "gpt-5.5",
            input: prompt
        });

        res.json({
            success: true,
            result: response.output_text
        });

    } catch (error) {
        console.error("AI Error:", error);

        res.status(500).json({
            success: false,
            message: "AI assistant could not generate topics."
        });
    }
});

module.exports = router;