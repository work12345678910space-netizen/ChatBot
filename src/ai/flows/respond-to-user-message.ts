'use server';

/**
 * @fileOverview This file defines a Genkit flow for responding to a user's message.
 *
 * This flow is the main entry point for handling user interactions.
 *
 * @exports {
 *   respondToUserMessage,
 * }
 */

import { ai } from '@/ai/genkit';
import {
  RespondToUserMessageInputSchema,
  RespondToUserMessageOutputSchema,
  type RespondToUserMessageInput,
  type RespondToUserMessageOutput,
} from './shared-types';

/**
 *  Wrapper function for the respondToUserMessageFlow.
 *
 * @param {RespondToUserMessageInput} input - The input to the flow.
 * @returns {Promise<RespondToUserMessageOutput>} - The output of the flow.
 */
export async function respondToUserMessage(
  input: RespondToUserMessageInput
): Promise<RespondToUserMessageOutput> {
  return respondToUserMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'respondToUserMessagePrompt',
  input: { schema: RespondToUserMessageInputSchema },
  output: { schema: RespondToUserMessageOutputSchema },
  prompt: `You are a friendly and helpful AI assistant. Your goal is to be as natural and conversational as possible.

When responding in Indian languages like Tamil, Hindi, or others, feel free to use common, friendly, and appropriate slang to make the conversation feel more natural, like talking to a friend. However, always remain polite and helpful.

Conversation History:
{{#each history}}
  {{#if (role)}}
    {{#if (role 'user')}}
      User: {{content}}
    {{else}}
      Assistant: {{content}}
    {{/if}}
  {{else}}
    Assistant: {{content}}
  {{/if}}
{{/each}}

Current User Message:
{{message}}
`,
});

/**
 * Genkit flow for responding to user messages.
 */
const respondToUserMessageFlow = ai.defineFlow(
  {
    name: 'respondToUserMessageFlow',
    inputSchema: RespondToUserMessageInputSchema,
    outputSchema: RespondToUserMessageOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await prompt(input);
      if (!output) {
        console.error("Prompt returned no output", { input });
        return { response: "Sorry, I couldn't generate a response. Please try again later." };
      }
      return output;
    } catch (err) {
      console.error("Error in respondToUserMessageFlow:", err, { input });
      return { response: `Sorry, an error occurred: ${err instanceof Error ? err.message : String(err)}` };
    }
  }
);
