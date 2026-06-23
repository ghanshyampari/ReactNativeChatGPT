import axios from "axios";
import Constants from "expo-constants";

const API_KEY = Constants.expoConfig?.extra?.GEMINI_API_KEY || process.env.EXPO_PUBLIC_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("Warning: GEMINI_API_KEY is not configured");
}

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateResponse = async (message) => {
    let lastError;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            const response = await axios.post(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
                {
                    contents: [
                        {
                            parts: [
                                {
                                    text: message,
                                },
                            ],
                        },
                    ],
                },
                {
                    timeout: 30000,
                }
            );

            return response.data.candidates[0].content.parts[0].text;
        } catch (error) {
            lastError = error;
            const status = error.response?.status;

            console.log(`API Error (Attempt ${attempt}/${MAX_RETRIES}):`, status, error.message);

            // Don't retry on authentication errors
            if (status === 401 || status === 403) {
                return "API authentication failed. Please check your API key.";
            }

            // Retry on 503, 429, and network errors
            if ((status === 503 || status === 429 || !status) && attempt < MAX_RETRIES) {
                const waitTime = RETRY_DELAY * Math.pow(2, attempt - 1); // Exponential backoff
                console.log(`Retrying in ${waitTime}ms...`);
                await delay(waitTime);
                continue;
            }

            // Don't retry on other errors
            if (status && status !== 503 && status !== 429) {
                break;
            }
        }
    }

    // All retries exhausted
    const status = lastError?.response?.status;

    if (status === 503) {
        return "The AI service is temporarily unavailable. Please try again in a moment.";
    }
    if (status === 429) {
        return "Too many requests. Please wait a moment and try again.";
    }
    if (status === 401 || status === 403) {
        return "API authentication failed. Please check your API key.";
    }

    return "Sorry, something went wrong. Please try again.";
};