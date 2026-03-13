import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ChallengesBlockProps = {
  challenges: { challenge: string; solution: string }[];
};

export function ChallengesBlock({ challenges }: ChallengesBlockProps) {
  return (
    <div className="space-y-4">
      {challenges.map((item, index) => (
        <Card key={index}>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Výzva</Badge>
              <span className="text-sm text-muted-foreground">
                {index + 1}. z {challenges.length}
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-medium text-foreground">{item.challenge}</p>
            <div>
              <Badge variant="outline" className="mb-2">
                Riešenie
              </Badge>
              <p className="text-muted-foreground leading-relaxed">
                {item.solution}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
