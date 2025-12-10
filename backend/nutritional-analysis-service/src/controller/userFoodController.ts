import { Request, Response } from 'express';
import * as dotenv from 'dotenv';

import { GoogleGenAI } from '@google/genai';

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
});

export const foodAnalysis = async (req: Request, res: Response): Promise<void> => {
  try {
    const { imageBase64 } = req.body;

    if (!imageBase64) {
      res.status(400).json({ error: 'imageBase64 field is required' });
      return;
    }
    const buffer = Buffer.from(imageBase64, 'base64');

   
    const normalizedBase64 = buffer.toString('base64');

    const contents = [
      {
        role: 'user',
        parts: [
          {
            inlineData: {
              data: normalizedBase64,
              mimeType: 'image/png', 
            },
          },
          {
            text: `You are a nutrition expert with deep knowledge of both modern and Ayurvedic nutrition.

1. Detect the food item(s) in the uploaded image.
2. Provide modern nutrition values per 100g (Calories as number, Protein, Carbs, Fats as strings with units, Vitamins as array, Minerals as array).
3. Provide Ayurvedic mapping:
   - Rasa (taste)
   - Guna (qualities: heavy/light, oily/dry, etc.)
   - Virya (heating/cooling)
   - Vipaka (post-digestive effect)
   - Effect on Doshas (Vata, Pitta, Kapha) - each should describe if it increases, decreases, or pacifies

Return ONLY a valid JSON object in the following structure:
{
  "food_detected": "<detected food name>",
  "modern_nutrition": {
    "calories": <number>,
    "protein": "<string with units>",
    "carbs": "<string with units>",
    "fats": "<string with units>",
    "vitamins": ["list of vitamins"],
    "minerals": ["list of minerals"]
  },
  "ayurvedic_nutrition": {
    "rasa": "<value>",
    "guna": "<qualities>",
    "virya": "<heating_or_cooling>",
    "vipaka": "<post_digestive_effect>",
    "doshaEffect": {
      "vata": "<effect>",
      "pitta": "<effect>",
      "kapha": "<effect>"
    }
  }
}


Do not include any text before or after the JSON. The response must be valid JSON only.`,
          },
        ],
      },
    ];

    const genResponse = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents,
    });

    const text = genResponse.text;
    if (!text) {
      res.status(500).json({ error: 'Empty response from Gemini API' });
      return;
    }

    try {
      // Clean the response text to extract JSON
      let cleanText = text.trim();
      
      // Remove any markdown code blocks
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/```json\n?/, '').replace(/\n?```$/, '');
      } else if (cleanText.startsWith('```')) {
        cleanText = cleanText.replace(/```\n?/, '').replace(/\n?```$/, '');
      }
      
      const jsonResponse = JSON.parse(cleanText);
      
      // Validate response structure
      if (!jsonResponse.food_detected || !jsonResponse.modern_nutrition || !jsonResponse.ayurvedic_nutrition) {
        throw new Error('Invalid response structure from AI');
      }

      // Ensure calories is a number
      if (jsonResponse.modern_nutrition.calories) {
        jsonResponse.modern_nutrition.calories = parseInt(jsonResponse.modern_nutrition.calories) || 0;
      }
      
      res.status(200).json(jsonResponse);
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      console.error('Raw response:', text);
      
      // Fallback response
      const fallbackResponse = {
        food_detected: "Unknown Food Item",
        modern_nutrition: {
          calories: 100,
          protein: "2.0g",
          carbs: "20g",
          fats: "1.0g",
          vitamins: ["Vitamin C"],
          minerals: ["Potassium"]
        },
        ayurvedic_nutrition: {
          rasa: "Sweet",
          guna: "Light",
          virya: "Neutral",
          vipaka: "Sweet",
          doshaEffect: {
            vata: "Neutral",
            pitta: "Neutral",
            kapha: "Neutral"
          }
        }
      };
      
      res.status(200).json(fallbackResponse);
    }
  } catch (error) {
    console.error('Food analysis error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};