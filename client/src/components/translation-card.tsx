import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { AlertCircle } from "lucide-react";
import { decodeHtmlEntities } from "@/lib/utils";

interface TranslationCardProps {
  languageName: string;
  translatedText: string;
  isLoading: boolean;
}

export function TranslationCard({
  languageName,
  translatedText,
  isLoading,
}: TranslationCardProps) {
  const isFailed = translatedText === "[Translation unavailable]";
  const decodedText = decodeHtmlEntities(translatedText);

  return (
    <Card className="min-h-48 shadow-lg-soft hover-elevate transition-smooth hover:shadow-xl hover:-translate-y-1" data-testid={`card-translation-${languageName.toLowerCase()}`}>
      <CardHeader className="pb-4 gap-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg font-semibold" data-testid={`text-language-${languageName.toLowerCase()}`}>
            {languageName}
          </CardTitle>
          {isFailed && (
            <Badge variant="destructive" className="gap-1">
              <AlertCircle className="h-3 w-3" />
              Failed
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-3/4" />
          </div>
        ) : (
          <p 
            className={`text-2xl md:text-3xl font-normal break-words ${isFailed ? 'text-muted-foreground italic' : ''}`}
            data-testid={`text-translated-${languageName.toLowerCase()}`}
          >
            {decodedText}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
