import { GoogleGenAI } from "@google/genai";

export interface EvaluationResponse {
  grammarScore: number;
  vocabularyScore: number;
  overallScore: number;
  suggestions: string[];
  transcript?: string; // Appended for audio evaluation
}

export async function evaluateSpeech(
  topic: string,
  transcript: string,
  audioBase64?: string,
  mimeType: string = "audio/webm"
): Promise<EvaluationResponse> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Please define the GEMINI_API_KEY environment variable inside .env.local");
  }

  const ai = new GoogleGenAI({ apiKey });

  // 1. Text-Only prompt (when speech recognition worked locally)
  const textPrompt = `
You are an expert English language examiner (like an IELTS or TOEFL speaking examiner). 
Evaluate the following spoken English transcript for a given topic.

Topic: "${topic}"
Transcript: "${transcript}"

Note: The transcript is generated via speech-to-text, so it may lack punctuation, capitalization, or have minor phonetic errors. Please focus on:
1. Grammar (sentence structure, verb tense correctness, prepositions, completeness).
2. Vocabulary (lexical range, word choice, variety, avoidance of repetitive words).
3. Overall coherence and relevance to the topic.

Provide scores between 0 and 100 for Grammar, Vocabulary, and an Overall score (which is an integrated assessment, not a simple average).
Also provide 3 to 5 clear, constructive, and actionable suggestions for improvement. Each suggestion should be a single, concise point.

Return the result in JSON format matching the schema.
  `;

  // 2. Multimodal Audio prompt (when browser Speech recognition failed)
  const audioPrompt = `
You are an expert English language examiner (like an IELTS or TOEFL speaking examiner). 
Analyze the provided speaking audio response for the given topic.

Topic: "${topic}"

Your tasks are:
1. Precisely transcribe the spoken audio into text. Write the complete transcription into the "transcript" JSON field.
2. Evaluate the speaking performance for:
   - Grammar (sentence structure, verb tense correctness, prepositions, completeness).
   - Vocabulary (lexical range, word choice, variety, avoidance of repetitive words).
   - Coherence, pronunciation, and relevance to the topic.
3. Provide scores between 0 and 100 for Grammar, Vocabulary, and an Overall score (which is an integrated assessment, not a simple average).
4. Provide 3 to 5 clear, constructive, and actionable suggestions for improvement. Each suggestion should be a single, concise point.

Return the result in JSON format matching the schema.
  `;

  try {
    const isAudio = !!audioBase64;
    const contents = isAudio
      ? [
          {
            inlineData: {
              data: audioBase64,
              mimeType: mimeType,
            },
          },
          audioPrompt,
        ]
      : [textPrompt];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            transcript: {
              type: "STRING",
              description: "Precise transcription of the spoken audio (only required/returned if evaluating an audio file)",
            },
            grammarScore: {
              type: "INTEGER",
              description: "Grammar score from 0 to 100",
            },
            vocabularyScore: {
              type: "INTEGER",
              description: "Vocabulary score from 0 to 100",
            },
            overallScore: {
              type: "INTEGER",
              description: "Overall English speaking evaluation score from 0 to 100",
            },
            suggestions: {
              type: "ARRAY",
              items: {
                type: "STRING",
              },
              description: "List of 3 to 5 constructive suggestions for improvement",
            },
          },
          required: ["grammarScore", "vocabularyScore", "overallScore", "suggestions"],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini API");
    }

    const result = JSON.parse(responseText) as EvaluationResponse;
    return result;
  } catch (error) {
    console.error("Gemini Evaluation API Error:", error);
    throw new Error("Failed to evaluate speech using Gemini.");
  }
}
