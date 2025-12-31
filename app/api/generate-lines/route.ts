import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY || "dummy_key",
});

// Fallback lines in case API fails or key is missing
const fallbackLines = [
    "You are my favorite wish for the new year.",
    "Every moment with you is magic.",
    "My heart beats only for you.",
    "Here's to another year of us.",
    "You make every year the best year.",
];

export async function POST() {
    try {
        if (!process.env.GROQ_API_KEY) {
            // Return a random fallback line if no key
            const randomLine = fallbackLines[Math.floor(Math.random() * fallbackLines.length)];
            return NextResponse.json({ line: randomLine });
        }

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a poet. Output ONLY the raw text of a romantic, beautiful, short line (max 15 words) for a New Year wish to her. No quotes, no explanations.",
                },
                {
                    role: "user",
                    content: "Generate one romantic line.",
                },
            ],
            model: "llama3-8b-8192",
        });

        const line = completion.choices[0]?.message?.content?.trim() || "Happy New Year, my love.";

        // Clean up any quotes if the model added them despite instructions
        const cleanLine = line.replace(/^["']|["']$/g, '');

        return NextResponse.json({ line: cleanLine });
    } catch (error) {
        console.error("Groq API Error:", error);
        const randomLine = fallbackLines[Math.floor(Math.random() * fallbackLines.length)];
        return NextResponse.json({ line: randomLine });
    }
}
