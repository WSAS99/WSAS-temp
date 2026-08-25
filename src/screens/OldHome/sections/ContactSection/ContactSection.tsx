import { Card, CardContent } from "../../../../components/ui/card";

const contactMethods = [
  {
    icon: "/discord.svg",
    label: "Discord",
    value: "!Elias#3519",
  },
  {
    icon: "/email.svg",
    label: "Email",
    value: "elias@elias.me",
  },
];

export const ContactSection = (): JSX.Element => {
  return (
    <section
      className="w-full [font-family:'Fira_Code',Helvetica]"
      aria-labelledby="contacts-heading"
    >
      <div className="mx-auto w-full max-w-[1023px]">
        <header className="flex w-full max-w-[317px] items-center gap-4">
          <h2
            id="contacts-heading"
            className="flex shrink-0 text-[32px] font-medium leading-[normal] tracking-[0]"
          >
            <span className="text-app-primary">#</span>
            <span className="text-white">contacts</span>
          </h2>
          <img
            className="h-px min-w-0 flex-1"
            alt=""
            aria-hidden="true"
            src="/line-7--stroke-.svg"
          />
        </header>
        <div className="mt-12 flex flex-col items-start justify-between gap-8 md:flex-row md:gap-12">
          <p className="max-w-[507px] text-base font-medium leading-[normal] tracking-[0] text-gray">
            I&apos;m interested in freelance opportunities. However, if you have
            other request or question, don&apos;t hesitate to contact me
          </p>
          <Card className="w-[204px] shrink-0 rounded-none border-[#abb2bf] bg-transparent text-inherit shadow-none">
            <CardContent className="flex min-h-[139px] flex-col items-start gap-4 p-4">
              <h3 className="text-base font-semibold leading-[normal] tracking-[0] text-white">
                Message me here
              </h3>
              <address className="flex flex-col items-start gap-2 not-italic">
                {contactMethods.map((method) => (
                  <div
                    key={method.label}
                    className="flex items-center gap-[5px] text-base font-normal leading-[normal] tracking-[0] text-gray"
                  >
                    <img
                      className="h-8 w-8 shrink-0"
                      alt=""
                      aria-hidden="true"
                      src={method.icon}
                    />
                    <span>{method.value}</span>
                  </div>
                ))}
              </address>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
