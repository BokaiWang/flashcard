import PageHeader from "@/components/common/PageHeader";
import SelectDeckSection from "@/components/studyPage/SelectDeckSection";
import StudyConfigSection from "@/components/studyPage/StudyConfigSection";
import StudySessionSummary from "@/components/studyPage/StudySessionSummary";
import { Mode } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

const studyConfigSchema = z.object({
  selectedDeck: z.string("Please select a deck"),
  cardCount: z.number(),
  mode: z.enum(Mode),
  ratio: z.number().optional(),
});

export type FormValues = z.infer<typeof studyConfigSchema>;

const StudyPage = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(studyConfigSchema),
    defaultValues: {
      selectedDeck: "",
      cardCount: 10,
      mode: Mode.NEW,
      ratio: 70,
    },
  });

  return (
    <>
      <PageHeader
        title="Study"
        japaneseTitle="勉強しましょう"
        description={
          <p className="text-muted-foreground">
            Choose a deck to customize your study session
          </p>
        }
      />
      <div className="p-10 grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div className="min-w-0 space-y-4">
          <SelectDeckSection form={form} />
          <StudyConfigSection form={form} />
        </div>
        <div className="min-w-0 md:sticky md:top-20">
          <StudySessionSummary form={form} />
        </div>
      </div>
    </>
  );
};

export default StudyPage;
