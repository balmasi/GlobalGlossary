import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Settings, Maximize2, Minimize2 } from "lucide-react";
import { TranslationCard } from "@/components/translation-card";
import { SettingsModal } from "@/components/settings-modal";
import type { TranslateResponse, Language } from "@shared/schema";
import { AVAILABLE_LANGUAGES, DEFAULT_TARGET_LANGUAGES } from "@shared/schema";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [translations, setTranslations] = useState<TranslateResponse | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullScreen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Auto-resize translation input for better UX.
  useEffect(() => {
    if (!textareaRef.current) return;
    const textarea = textareaRef.current;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [inputText]);

  const [targetLanguages, setTargetLanguages] = useState<string[]>(() => {
    const saved = localStorage.getItem("targetLanguages");
    return saved ? JSON.parse(saved) : DEFAULT_TARGET_LANGUAGES;
  });

  const translateMutation = useMutation({
    mutationFn: async () => {
      if (!inputText.trim()) {
        throw new Error("Please enter text to translate");
      }
      if (targetLanguages.length === 0) {
        throw new Error("Please select at least one target language in settings");
      }

      const res = await apiRequest("POST", "/api/translate", {
        text: inputText,
        sourceLang,
        targetLangs: targetLanguages,
      });
      const data = await res.json();
      return data as TranslateResponse;
    },
    onSuccess: (data) => {
      console.log("Translation response received:", data);
      const normalizedData: TranslateResponse = {
        sourceText: data.sourceText || "",
        sourceLang: data.sourceLang || "en",
        translations: Array.isArray(data.translations) ? data.translations : [],
      };
      console.log("Normalized data:", normalizedData);
      setTranslations(normalizedData);
    },
    onError: (error: Error) => {
      setTranslations(null);
      toast({
        title: "Translation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleTranslate = () => {
    translateMutation.mutate();
  };

  const handleSaveSettings = (selectedLanguages: string[]) => {
    setTargetLanguages(selectedLanguages);
    localStorage.setItem("targetLanguages", JSON.stringify(selectedLanguages));
    setIsSettingsOpen(false);
    toast({
      title: "Settings Saved",
      description: `${selectedLanguages.length} target language${selectedLanguages.length === 1 ? "" : "s"} selected`,
    });
  };

  const getLanguageName = (code: string): string => {
    return AVAILABLE_LANGUAGES.find((l) => l.code === code)?.name || code;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-card shadow-lg-soft">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold" data-testid="text-app-title">
            Global Glossary
          </h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSettingsOpen(true)}
            aria-label="Settings"
            data-testid="button-settings"
          >
            <Settings className="h-6 w-6" />
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="mb-12">
          <div className="bg-card border border-card-border rounded-lg p-8 shadow-lg-soft">
            <div className="space-y-6">
              <div>
                <Textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter word or phrase..."
                  rows={2}
                  className="min-h-[3.5rem] text-base md:text-xl leading-relaxed font-medium resize-none border-2 rounded-lg placeholder:text-foreground/50 overflow-hidden"
                  data-testid="input-translation-text"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="flex flex-col sm:flex-row gap-4 items-center flex-1">
                  <label htmlFor="source-language" className="text-base font-medium min-w-fit">
                    Translate from:
                  </label>
                  <Select value={sourceLang} onValueChange={setSourceLang}>
                    <SelectTrigger 
                      id="source-language"
                      className="w-full sm:w-48 h-12 text-base text-foreground"
                      data-testid="select-source-language"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {AVAILABLE_LANGUAGES.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code} data-testid={`option-source-${lang.code}`}>
                          {lang.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleTranslate}
                  disabled={translateMutation.isPending}
                  className="w-full sm:w-auto px-12 h-12 text-lg"
                  data-testid="button-translate"
                >
                  {translateMutation.isPending ? "Translating..." : "Translate"}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {translateMutation.isPending ? (
          <section className={isFullScreen ? "fixed inset-0 z-[100] bg-background p-6 overflow-y-auto animate-in fade-in duration-200" : ""}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Translations</h2>
              <div className="flex items-center gap-3">
                {isFullScreen ? (
                  <span className="text-xs text-muted-foreground/80 px-2 py-1 rounded-full bg-muted/40">
                    Press Esc to exit
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">Full screen</span>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsFullScreen(!isFullScreen)}
                  className="text-muted-foreground"
                  aria-label={isFullScreen ? "Exit full screen" : "Enter full screen"}
                >
                  {isFullScreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                </Button>
              </div>
            </div>
            <div className={isFullScreen ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"}>
              {[...targetLanguages]
                .sort((a, b) => getLanguageName(a).localeCompare(getLanguageName(b)))
                .map((langCode) => (
                <TranslationCard
                  key={langCode}
                  languageName={getLanguageName(langCode)}
                  translatedText=""
                  isLoading={true}
                />
              ))}
            </div>
          </section>
        ) : translations && Array.isArray(translations.translations) && translations.translations.length > 0 ? (
          <section className={isFullScreen ? "fixed inset-0 z-[100] bg-background p-6 overflow-y-auto animate-in fade-in duration-200" : ""}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold" data-testid="text-translations-header">
                Translations
              </h2>
              <div className="flex items-center gap-3">
                {isFullScreen ? (
                  <span className="text-xs text-muted-foreground/80 px-2 py-1 rounded-full bg-muted/40">
                    Press Esc to exit
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">Full screen</span>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsFullScreen(!isFullScreen)}
                  className="text-muted-foreground"
                  aria-label={isFullScreen ? "Exit full screen" : "Enter full screen"}
                >
                  {isFullScreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                </Button>
              </div>
            </div>
            <div className={isFullScreen ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"}>
              {[...(translations.translations || [])]
                .sort((a, b) => a.languageName.localeCompare(b.languageName))
                .map((translation) => (
                <TranslationCard
                  key={translation.language}
                  languageName={translation.languageName}
                  translatedText={translation.translatedText}
                  isLoading={false}
                />
              ))}
            </div>
          </section>
        ) : (
          <section>
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground" data-testid="text-empty-state">
                Enter text and press Translate to see translations
              </p>
            </div>
          </section>
        )}
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentLanguages={targetLanguages}
        onSave={handleSaveSettings}
      />
    </div>
  );
}
