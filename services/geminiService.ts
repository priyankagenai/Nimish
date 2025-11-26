import { GoogleGenAI } from "@google/genai";
import { RESUME_SUMMARY, EXPERIENCES, SKILL_CATEGORIES, EDUCATION } from '../constants';

// Construct a rich context from the resume constants
const buildContext = () => {
  const expStr = EXPERIENCES.map(e => 
    `Role: ${e.role} at ${e.company} (${e.period}). Key Tech: ${e.techStack.join(', ')}. Details: ${e.description.join(' ')}`
  ).join('\n\n');

  const skillsStr = SKILL_CATEGORIES.map(c => 
    `${c.category}: ${c.skills.join(', ')}`
  ).join('\n');

  const eduStr = EDUCATION.map(e => `${e.degree} from ${e.school}, ${e.year}`).join('\n');

  return `
    PROFILE SUMMARY: ${RESUME_SUMMARY}
    
    EXPERIENCE:
    ${expStr}
    
    SKILLS:
    ${skillsStr}
    
    EDUCATION:
    ${eduStr}
  `;
};

// Simple keyword-based fallback to ensure the portfolio always works for clients
const simulateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
        return "Hello! I'm running in offline demo mode. Feel free to ask about my experience with AWS, GCP, or Data Engineering!";
    }
    if (lowerQuery.includes('experience') || lowerQuery.includes('work') || lowerQuery.includes('job')) {
        return "I have over 10 years of experience in Data Engineering and Cloud AI, working with major financial institutions like Global Financial Services and Leading Investment Banks. My focus has been on building scalable ETL pipelines and GenAI solutions.";
    }
    if (lowerQuery.includes('skill') || lowerQuery.includes('tech') || lowerQuery.includes('stack')) {
        return "My core technical stack includes AWS (Redshift, Glue, Lambda), GCP (BigQuery, Vertex AI), and Big Data tools like Spark and Kafka. I'm also specialized in Generative AI using Gemini and Bedrock.";
    }
    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach')) {
        return "You can reach me at nimish@example.com or via the contact form below!";
    }
    return "That's a great question about my background. As I'm currently in demo mode, I'd suggest checking the 'Experience' section below for detailed project info!";
};

export const chatWithResume = async (userMessage: string): Promise<string> => {
  try {
    // Safety check for process.env in browser environment
    let apiKey: string | undefined;
    try {
        if (typeof process !== 'undefined' && process.env) {
            apiKey = process.env.API_KEY;
        }
    } catch (e) {
        console.warn("Could not access process.env");
    }
    
    // Fallback for Demo/No-Key scenarios to keep portfolio functional
    if (!apiKey) {
        console.warn("API_KEY not found. Running in Demo Mode.");
        return simulateResponse(userMessage);
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });
    
    const systemInstruction = `
      You are an AI assistant representing Nimish (a dummy persona for a portfolio demo). 
      Your goal is to answer questions about Nimish's professional background, skills, and experience based *strictly* on the provided context.
      
      Tone: Professional, confident, yet approachable.
      First person perspective: You can refer to Nimish as "I" or "me" to make it feel like an interactive portfolio, or "Nimish" if asked in third person.
      
      Context:
      ${buildContext()}
      
      If the answer is not in the context, politely say you don't have that specific information but highlight a related skill or experience she does have.
      Keep answers concise (under 100 words) unless asked for details.
    `;

    const modelId = 'gemini-2.5-flash'; 

    const response = await ai.models.generateContent({
      model: modelId,
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I'm checking my notes... could you ask that in a slightly different way?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Graceful fallback instead of breaking
    return simulateResponse(userMessage);
  }
};
