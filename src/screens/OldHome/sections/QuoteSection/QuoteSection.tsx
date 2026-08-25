import { Card, CardContent } from "../../../../components/ui/card";

const quote = {
  text: "With great power comes great electricity bill",
  author: "- Dr. Who",
};

export const QuoteSection = (): JSX.Element => {
  return (
    <section
      aria-label="Quote"
      className="flex w-full justify-center px-4 sm:px-8"
    >
      <div className="w-fit max-w-full">
        <Card className="relative w-fit max-w-full rounded-none border border-solid border-[#abb2bf] bg-app-background shadow-none">
          <CardContent className="p-8">
            <blockquote className="relative m-0">
              <img
                className="absolute -top-3.5 left-[11px] h-[29px] w-[41px] bg-app-background"
                alt="Frame"
                src="/frame-49.svg"
              />
              <p className="[font-family:'Fira_Code',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white">
                {quote.text}
              </p>
            </blockquote>
          </CardContent>
        </Card>
        <footer className="flex justify-end">
          <Card className="relative -mt-px rounded-none border border-solid border-[#abb2bf] bg-app-background shadow-none">
            <CardContent className="p-4">
              <img
                className="absolute -top-3.5 right-[17px] h-[29px] w-[41px] bg-app-background"
                alt="Frame"
                src="/frame-49.svg"
              />
              <cite className="[font-family:'Fira_Code',Helvetica] text-2xl font-normal not-italic leading-[normal] tracking-[0] text-white">
                {quote.author}
              </cite>
            </CardContent>
          </Card>
        </footer>
      </div>
    </section>
  );
};
