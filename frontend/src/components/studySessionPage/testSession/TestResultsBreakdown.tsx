import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Check, X } from "lucide-react";
import type { TestResult } from "@/types";

const ResultIcon = ({ isCorrect }: { isCorrect: boolean }) =>
  isCorrect ? (
    <Check className="size-5 text-green-600" />
  ) : (
    <X className="size-5 text-red-600" />
  );

const TestResultsBreakdown = ({ results }: { results: TestResult[] }) => {
  return (
    <div className="rounded-2xl border bg-background p-3 shadow-sm md:p-4">
      <div className="hidden md:block">
        <Table>
          <TableHeader className="bg-violet-100 dark:bg-violet-900">
            <TableRow>
              <TableHead className="w-14 text-center">#</TableHead>
              <TableHead>Question</TableHead>
              <TableHead>Your Answer</TableHead>
              <TableHead>Correct Answer</TableHead>
              <TableHead>Result</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.map((result, index) => (
              <TableRow
                key={result.id}
                className="odd:bg-background even:bg-violet-50/70 dark:even:bg-violet-950/50"
              >
                <TableCell className="text-center font-semibold">
                  {index + 1}
                </TableCell>
                <TableCell className="font-medium">{result.question}</TableCell>
                <TableCell>{result.userAnswer}</TableCell>
                <TableCell>{result.correctAnswer}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      result.isCorrect
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                  >
                    <ResultIcon isCorrect={result.isCorrect} />
                    {result.isCorrect ? "Correct" : "Incorrect"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Accordion className="md:hidden">
        {results.map((result, index) => (
          <AccordionItem key={result.id} value={result.id}>
            <AccordionTrigger className="items-center gap-3 px-2 py-3 hover:no-underline">
              <span className="w-5 shrink-0 font-bold">{index + 1}</span>
              <span className="min-w-0 flex-1 truncate text-base font-semibold">
                {result.question}
              </span>
              <ResultIcon isCorrect={result.isCorrect} />
            </AccordionTrigger>
            <AccordionContent className="grid grid-cols-2 gap-4 bg-violet-50 px-3 py-3 dark:bg-violet-950">
              <div>
                <p className="text-xs text-muted-foreground">Your answer</p>
                <p className="font-semibold">{result.userAnswer}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Correct answer
                </p>
                <p className="font-semibold">{result.correctAnswer}</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default TestResultsBreakdown;
