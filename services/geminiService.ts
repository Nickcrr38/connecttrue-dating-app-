import { GoogleGenAI } from "@google/genai";
import type { User } from '../types';

// FIX: Removed `as string` cast for API_KEY to align with guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBio = async (interests: string, tone: string): Promise<string> => {
  if (!interests || !tone) {
    return "Tell us a little about yourself!";
  }

  const prompt = `You are a creative and witty profile writer for a modern social app. Based on the user's interests and desired tone, write a short, engaging, and friendly bio (around 30-40 words).

  User's Interests: "${interests}"
  Desired Tone: "${tone}"

  Generate the bio. Do not use hashtags or emojis. Make it sound authentic and approachable.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    // FIX: Replaced regex with string manipulation to avoid "Invalid regular expression flags" error.
    let text = response.text.trim();
    if (text.startsWith('"')) {
      text = text.slice(1);
    }
    if (text.endsWith('"')) {
      text = text.slice(0, -1);
    }
    return text;
  } catch (error) {
    console.error("Error generating bio with Gemini API:", error);
    return "Lover of life, adventure, and everything in between."; // Fallback bio
  }
};

export const generateCompatibilityReport = async (currentUser: User, otherUser: User): Promise<string> => {
  const prompt = `You are a relationship and compatibility expert for a social app called ConnectTrue. Your goal is to provide a short, positive, and insightful summary of why two users might be a good match, based on their profiles.

  User 1 (Current User):
  - Bio: "${currentUser.bio}"
  - Interests: ${currentUser.interests.join(', ')}

  User 2 (Potential Match):
  - Name: ${otherUser.name}
  - Bio: "${otherUser.bio}"
  - Interests: ${otherUser.interests.join(', ')}

  Analyze their profiles and generate a compatibility insight (around 40-50 words). Focus on shared interests, complementary personality traits suggested by their bios, and suggest a potential conversation starter. The tone should be encouraging and friendly. Do not use their names in the response.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating compatibility report with Gemini API:", error);
    return "You both seem to have a shared passion for adventure and creativity. This could be a really exciting connection!"; // Fallback report
  }
};

// ADD: New function to generate a personalized icebreaker.
export const generateIcebreaker = async (currentUser: User, otherUser: User): Promise<string> => {
  const prompt = `You are a fun and clever AI assistant for a social app. Your task is to generate a short, witty, and charming icebreaker message from one user to another, based on their shared interests or something interesting from the recipient's profile.

  Sender Profile (summary):
  - Interests: ${currentUser.interests.join(', ')}

  Recipient Profile:
  - Name: ${otherUser.name}
  - Bio: "${otherUser.bio}"
  - Interests: ${otherUser.interests.join(', ')}

  Generate a single opening line (1-2 sentences) that is not generic. It should be personalized and mention a specific shared interest or something from their bio. The tone should be lighthearted and easy to respond to. Do not use hashtags or emojis. Do not enclose it in quotes.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating icebreaker with Gemini API:", error);
    return `Hey ${otherUser.name}! I saw you're into ${otherUser.interests[0]}. Me too!`; // Fallback
  }
};