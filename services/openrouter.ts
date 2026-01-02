/**
 * OpenRouter API service for generating affirmations
 */

import { MoodLevel, moodToPrompt, getRandomMockAffirmation } from '../constants/affirmations';

// Replace with your actual OpenRouter API key
// In production, use environment variables (expo-constants with app.config.js)
const OPENROUTER_API_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY || 'sk-or-v1-demo-key';
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export interface AffirmationResult {
  text: string;
  fromAPI: boolean;
}

export async function generateAffirmation(mood: MoodLevel): Promise<AffirmationResult> {
  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://zenpulse.app', // Optional but recommended
        'X-Title': 'ZenPulse Meditation App', // Optional but recommended
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo', // Free tier model
        messages: [
          {
            role: 'system',
            content: 'Ты помощник по медитации, который создает вдохновляющие аффирмации на русском языке.',
          },
          {
            role: 'user',
            content: moodToPrompt[mood],
          },
        ],
        max_tokens: 150,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      console.warn('OpenRouter API returned non-OK status:', response.status);
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      const affirmationText = data.choices[0].message.content.trim();
      return {
        text: affirmationText,
        fromAPI: true,
      };
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    // Return mock affirmation as fallback
    return {
      text: getRandomMockAffirmation(mood),
      fromAPI: false,
    };
  }
}

