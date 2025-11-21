import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import axios from "axios";
import { translateRequestSchema, type TranslateResponse, type TranslationResult, AVAILABLE_LANGUAGES } from "@shared/schema";

const MYMEMORY_API = "https://api.mymemory.translated.net/get";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/translate", async (req, res) => {
    try {
      const validatedData = translateRequestSchema.parse(req.body);
      const { text, sourceLang, targetLangs } = validatedData;

      const translationPromises = targetLangs.map(async (targetLang) => {
        try {
          const langpair = `${sourceLang}|${targetLang}`;
          const response = await axios.get(
            MYMEMORY_API,
            {
              params: {
                q: text,
                langpair,
              },
              timeout: 10000,
            }
          );

          const languageName = AVAILABLE_LANGUAGES.find((l) => l.code === targetLang)?.name || targetLang;

          if (response.data.responseStatus === 200 && response.data.responseData?.translatedText) {
            return {
              language: targetLang,
              languageName,
              translatedText: response.data.responseData.translatedText,
            } as TranslationResult;
          } else {
            throw new Error("Translation not available");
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
