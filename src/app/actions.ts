"use server";

import { respondToUserMessage, type RespondToUserMessageInput } from "@/ai/flows/respond-to-user-message";
import { translateText, type TranslateTextInput } from "@/ai/flows/translate-text";
import { textToSpeech, type TextToSpeechInput } from "@/ai/flows/text-to-speech";

export async function getAiResponse(input: RespondToUserMessageInput & { language: string }) {
  try {
    const { language, ...chatInput } = input;
    const output = await respondToUserMessage(chatInput);

    if (language && language !== 'en') {
       const translatedOutput = await translateText({ text: output.response, language });
       return { success: true, response: translatedOutput.translatedText };
    }

    return { success: true, response: output.response };
  } catch (error) {
    console.error("AI response error:", error);
    return { success: false, error: "I'm sorry, I encountered an error. Please try again." };
  }
}

export async function getAudioResponse(input: TextToSpeechInput) {
  try {
    const output = await textToSpeech(input);
    return { success: true, audio: output.audio };
  } catch (error) {
    console.error("Text-to-speech error:", error);
    return { success: false, error: "I'm sorry, I couldn't generate audio for that message." };
  }
}
