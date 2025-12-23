import { GoogleGenerativeAI } from "@google/generative-ai";
import { YoutubeTranscript } from 'youtube-transcript';
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  const { url } = await req.json();
  const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();

  try {
    const transcript = await YoutubeTranscript.fetchTranscript(videoId);
    const text = transcript.map(t => t.text).join(' ');

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Based on this transcript: "${text}", provide:
    1. A short paragraph of "Exam Tips".
    2. A list of 3-4 "Key Concepts".
    Format as JSON: { "tips": "...", "concepts": ["...", "..."] }`;

    const result = await model.generateContent(prompt);
    const response = JSON.parse(result.response.text());

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json({ error: "Failed to parse video" }, { status: 500 });
  }
}