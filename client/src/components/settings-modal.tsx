import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AVAILABLE_LANGUAGES } from "@shared/schema";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguages: string[];
  onSave: (selectedLanguages: string[]) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  currentLanguages,
  onSave,
}: SettingsModalProps) {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(currentLanguages);

  useEffect(() => {
    if (isOpen) {
      setSelectedLanguages(currentLanguages);
    }
  }, [isOpen, currentLanguages]);

  const toggleLanguage = (langCode: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(langCode)
        ? prev.filter((code) => code !== langCode)
        : [...prev, langCode]
    );
  };

  const handleSave = () => {
    onSave(selectedLanguages);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-xl" data-testid="text-settings-title">
            Select Target Languages
          </DialogTitle>
          <DialogDescription>
            Choose the languages you want to translate to. These will be displayed when you translate text.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[50vh] pr-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4">
            {AVAILABLE_LANGUAGES.map((language) => (
              <div
                key={language.code}
                className="flex items-center space-x-3 p-4 rounded-md hover-elevate"
                data-testid={`checkbox-language-${language.code}`}
              >
                <Checkbox
                  id={language.code}
                  checked={selectedLanguages.includes(language.code)}
                  onCheckedChange={() => toggleLanguage(language.code)}
                  data-testid={`input-checkbox-${language.code}`}
                />
                <Label
                  htmlFor={language.code}
                  className="text-base cursor-pointer flex-1"
                >
                  {language.name}
                </Label>
              </div>
            ))}
          </div>
        </ScrollArea>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-cancel-settings"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={selectedLanguages.length === 0}
            className="h-12"
            data-testid="button-save-settings"
          >
            Save ({selectedLanguages.length} selected)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
