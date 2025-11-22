import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import axios from "axios";
import { translateRequestSchema, type TranslateResponse, type TranslationResult, AVAILABLE_LANGUAGES } from "../shared/schema.js";

const GOOGLE_TRANSLATE_API = "https://www.googleapis.com/language/translate/v2";
const GOOGLE_API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY;

// Map language codes to Google Translate codes (some codes differ)
const LANGUAGE_CODE_MAP: Record<string, string> = {
  "zh": "zh-CN", // Google uses zh-CN for simplified Chinese
};

function mapLanguageCode(code: string): string {
  return LANGUAGE_CODE_MAP[code] || code;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/translate", async (req, res) => {
    try {
      if (!GOOGLE_API_KEY) {
        throw new Error("GOOGLE_TRANSLATE_API_KEY environment variable is not set");
      }

      const validatedData = translateRequestSchema.parse(req.body);
      const { text, sourceLang, targetLangs } = validatedData;

      const translationPromises = targetLangs.map(async (targetLang) => {
        try {
          const googleTargetLang = mapLanguageCode(targetLang);
          const googleSourceLang = mapLanguageCode(sourceLang);

          const response = await axios.post(
            GOOGLE_TRANSLATE_API,
            {
              q: text,
              target: googleTargetLang,
              source: googleSourceLang,
            },
            {
              params: {
                key: GOOGLE_API_KEY,
              },
              timeout: 10000,
            }
          );

          const languageName = AVAILABLE_LANGUAGES.find((l) => l.code === targetLang)?.name || targetLang;

          console.log(`Google Translate response for ${targetLang}:`, JSON.stringify(response.data).substring(0, 200));
          
          if (response.data.data?.translations && response.data.data.translations.length > 0) {
            const translatedText = response.data.data.translations[0].translatedText;
            return {
              language: targetLang,
              languageName,
              translatedText,
            } as TranslationResult;
          } else {
            console.error(`No translation found for ${targetLang}. Response:`, response.data);
            throw new Error("No translation in response");
          }
        } catch (error: any) {
          console.error(`Translation failed for ${targetLang}:`, error.response?.data || error.message);
          
          const languageName = AVAILABLE_LANGUAGES.find((l) => l.code === targetLang)?.name || targetLang;
          return {
            language: targetLang,
            languageName,
            translatedText: "[Translation unavailable]",
          } as TranslationResult;
        }
      });

      const translations = await Promise.all(translationPromises);

      const response: TranslateResponse = {
        sourceText: text,
        sourceLang,
        translations,
      };

      res.json(response);
    } catch (error: any) {
      console.error("Translation error:", error);
      
      const text = req.body?.text || "";
      const sourceLang = req.body?.sourceLang || "en";
      const targetLangs = Array.isArray(req.body?.targetLangs) ? req.body.targetLangs : [];
      
      const failedTranslations = targetLangs.map((targetLang: string) => {
        const languageName = AVAILABLE_LANGUAGES.find((l) => l.code === targetLang)?.name || targetLang;
        return {
          language: targetLang,
          languageName,
          translatedText: "[Translation unavailable]",
        } as TranslationResult;
      });

      const errorResponse: TranslateResponse = {
        sourceText: text,
        sourceLang,
        translations: failedTranslations,
      };
      
      res.status(200).json(errorResponse);
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
