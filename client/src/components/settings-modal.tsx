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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AVAILABLE_LANGUAGES } from "@shared/schema";
import { Search } from "lucide-react";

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
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      setSelectedLanguages(currentLanguages);
      setSearchQuery("");
    }
  }, [isOpen, currentLanguages]);

  const toggleLanguage = (langCode: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(langCode)
        ? prev.filter((code) => code !== langCode)
        : [...prev, langCode]
    );
  };

  const deselectAll = () => {
    setSelectedLanguages([]);
  };

  const handleSave = () => {
    if (selectedLanguages.length === 0) return;
    onSave(selectedLanguages);
  };

  const filteredLanguages = AVAILABLE_LANGUAGES.filter((language) =>
    language.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-xl" data-testid="text-settings-title">
            Select Target Languages
          </DialogTitle>
          <DialogDescription>
            Choose the languages you want to translate to.
          </DialogDescription>
        </DialogHeader>

        <div className="my-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search languages..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="font-medium text-muted-foreground">Languages</span>
          <button
            type="button"
            onClick={deselectAll}
            disabled={selectedLanguages.length === 0}
            className="text-blue-600 hover:text-blue-700 font-medium disabled:text-muted-foreground disabled:cursor-not-allowed"
          >
            Deselect All
          </button>
        </div>

        <ScrollArea className="h-[50vh] pr-4 -mr-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pb-4">
            {filteredLanguages.map((language) => (
              <div
                key={language.code}
                className="flex items-center gap-2 p-1.5 rounded-md hover:bg-accent transition-colors"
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
                  className="text-sm cursor-pointer flex-1 font-normal truncate"
                  title={language.name}
                >
                  {language.name}
                </Label>
              </div>
            ))}
            {filteredLanguages.length === 0 && (
              <div className="col-span-full text-center py-8 text-muted-foreground">
                No languages found matching "{searchQuery}"
              </div>
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="gap-2 pt-4 border-t mt-auto">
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
            data-testid="button-save-settings"
          >
            Save ({selectedLanguages.length} selected)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
