import { z } from "zod";

export const translateRequestSchema = z.object({
  text: z.string().min(1, "Text is required"),
  sourceLang: z.string(),
  targetLangs: z.array(z.string()).min(1, "At least one target language is required"),
});

export type TranslateRequest = z.infer<typeof translateRequestSchema>;

export interface TranslationResult {
  language: string;
  languageName: string;
  translatedText: string;
}

export interface TranslateResponse {
  sourceText: string;
  sourceLang: string;
  translations: TranslationResult[];
}

export interface Language {
  code: string;
  name: string;
}

export const AVAILABLE_LANGUAGES: Language[] = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "ko", name: "Korean" },
  { code: "tr", name: "Turkish" },
  { code: "pl", name: "Polish" },
  { code: "uk", name: "Ukrainian" },
  { code: "vi", name: "Vietnamese" },
  { code: "nl", name: "Dutch" },
  { code: "sv", name: "Swedish" },
  { code: "cs", name: "Czech" },
  { code: "ro", name: "Romanian" },
  { code: "el", name: "Greek" },
  { code: "hu", name: "Hungarian" },
  { code: "da", name: "Danish" },
  { code: "fi", name: "Finnish" },
  { code: "id", name: "Indonesian" },
  { code: "th", name: "Thai" },
  { code: "he", name: "Hebrew" },
  { code: "fa", name: "Persian" },
  { code: "bn", name: "Bengali" },
  { code: "ms", name: "Malay" },
];

export const DEFAULT_TARGET_LANGUAGES = ["es", "fr", "zh", "ar"];
