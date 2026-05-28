export async function classifyTask(taskText, deadline) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const deadlineInfo = deadline
    ? `The task deadline is: ${deadline}.`
    : "No deadline provided.";

  const prompt = `
You are an expert productivity assistant specializing in the Eisenhower Matrix. 
Classify the following task accurately based on its true necessity and time-sensitivity.

Task: "${taskText}"
${deadlineInfo}

Return ONLY a JSON object in this exact format:
{
  "quadrant": "Q1",
  "label": "Important & Must Do",
  "urgencyScore": 8
}

CRITICAL CLASSIFICATION RULES:
- Q1 (Urgent & Important): High-stakes deadlines, emergencies, critical issues due immediately. Examples: exam tomorrow, fix production bug, submit report today.
- Q2 (Important but Can Wait): Long-term goals, self-improvement, career growth, no panic deadline. Examples: build portfolio, learn a skill, read a book.
- Q3 (Urgent but Not Important): Tasks that MUST be done soon but don't contribute to major goals. Examples: fill hostel fee form, reply to group messages, attend mandatory but low-value meetings, administrative paperwork, booking rooms.
- Q4 (Not Important & Optional): Pure distractions, entertainment, time-wasters. Examples: scroll Instagram, watch shows, rearrange wallpaper.

IMPORTANT: Administrative tasks with deadlines (forms, registrations, routine replies) always go to Q3, NOT Q2.

Label options MUST match the quadrant exactly:
"Q1" -> "Important & Must Do"
"Q2" -> "Important but Can Wait"
"Q3" -> "Not Important but Must Do"
"Q4" -> "Not Important & Optional"

Urgency Score: An integer from 1 to 10 reflecting how time-sensitive it is.
`;

  try {
    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
  contents: [{ parts: [{ text: prompt }] }],}),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Gemini API Error Response:", errorData);
      throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const rawText = data.candidates[0].content.parts[0].text;
    const cleaned = rawText.replace(/^```json\s*|```\s*$/g, "").trim();
    return JSON.parse(cleaned);

  } catch (error) {
    console.error("Failed to classify task:", error);
    throw error;
  }
}