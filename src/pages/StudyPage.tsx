import InputComponent from "@/components/common/InputComponent";
import PageHeader from "@/components/common/PageHeader";
import SelectDeckSection from "@/components/studyPage/SelectDeckSection";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const StudyPage = () => {
  return (
    <>
      <PageHeader
        title="Study"
        japaneseTitle="勉強しましょう"
        description="Choose a deck to customize your study session"
      />
      <div className="flex flex-col gap-3 md:flex-row p-5">
        <div className="flex flex-col gap-3">
          {/* SelectDect Section */}
          <SelectDeckSection />
          {/* StudyConfig Section */}
          <Card>
            <CardHeader>
              <CardTitle className="font-semibold">
                2 Configure study session
              </CardTitle>
              <CardDescription>
                Choose a deck to customize your session
              </CardDescription>
            </CardHeader>
            <CardContent className="flex">
              <section className="border rounded-md p-4">
                <div>
                  <header className="font-semibold">Number of cards</header>
                  <p className="text-muted-foreground">
                    Choose how many cards to study
                  </p>
                </div>
                <div>
                    
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default StudyPage;
