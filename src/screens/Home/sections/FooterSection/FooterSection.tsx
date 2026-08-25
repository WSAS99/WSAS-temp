import { Button } from "../../../../components/ui/button";

const socialMedia = [
  { name: "Github", src: "/github.svg" },
  { name: "Figma", src: "/figma.svg" },
  { name: "Discord", src: "/discord.svg" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex w-full flex-col items-center gap-8 bg-transparent pb-8">
      <img className="h-px w-full" alt="Line" src="/line-11.svg" />
      <div className="flex w-full max-w-[1025px] flex-col items-center gap-12 px-6">
        <div className="flex w-full flex-col items-start justify-between gap-10 sm:flex-row">
          <address className="flex flex-col items-start gap-4 not-italic">
            <div className="flex flex-wrap items-center gap-6">
              <div className="inline-flex items-center gap-[9px]">
                <span
                  className="h-4 w-4 bg-[url(/union.svg)] bg-[100%_100%]"
                  aria-hidden="true"
                />
                <span className="[font-family:'Fira_Code',Helvetica] text-base font-medium leading-[normal] tracking-[0] text-white">
                  Elias
                </span>
              </div>
              <a
                className="[font-family:'Fira_Code',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-gray transition-colors hover:text-white"
                href="mailto:elias@elias-dev.ml"
              >
                elias@elias-dev.ml
              </a>
            </div>
            <p className="[font-family:'Fira_Code',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-white">
              Web designer and front-end developer
            </p>
          </address>
          <section
            className="flex flex-col items-start gap-3"
            aria-labelledby="media-heading"
          >
            <h2
              id="media-heading"
              className="[font-family:'Fira_Code',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white"
            >
              Media
            </h2>
            <div className="flex items-center gap-2">
              {socialMedia.map((social) => (
                <Button
                  key={social.name}
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-none p-0 hover:bg-transparent"
                  aria-label={social.name}
                >
                  <img className="h-8 w-8" alt="" src={social.src} />
                </Button>
              ))}
            </div>
          </section>
        </div>
        <p className="[font-family:'Fira_Code',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-gray">
          © Copyright 2022. Made by Elias
        </p>
      </div>
    </footer>
  );
};
