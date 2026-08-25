import { Button } from "../../../../components/ui/button";

const dotRows = Array.from({ length: 5 }, (_, rowIndex) => ({
  id: `dot-row-${rowIndex}`,
  dots: Array.from(
    { length: 5 },
    (_, dotIndex) => `dot-${rowIndex}-${dotIndex}`,
  ),
}));

export const HeroSection = (): JSX.Element => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto grid w-full max-w-[1024px] grid-cols-1 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-[541px_minmax(0,469px)] lg:gap-x-[14px] lg:gap-y-0 lg:px-0 lg:py-0"
    >
      <div className="flex flex-col pt-0 lg:pt-[74px]">
        <h1
          id="hero-heading"
          className="max-w-[537px] [font-family:'Fira_Code',Helvetica] text-[28px] font-semibold leading-[1.3] tracking-[0] text-white sm:text-[32px] lg:leading-[normal]"
        >
          <span>Elias is a </span>
          <span className="text-[#c778dd]">web designer</span>
          <span> and </span>
          <span className="text-[#c778dd]">front-end developer</span>
        </h1>
        <p className="mt-8 max-w-[463px] [font-family:'Fira_Code',Helvetica] text-base font-normal leading-[25px] tracking-[0] text-gray">
          He crafts responsive websites where technologies meet creativity
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-auto w-fit rounded-none border-[#c778dd] bg-transparent px-4 py-2 [font-family:'Fira_Code',Helvetica] text-base font-medium leading-[normal] tracking-[0] text-white hover:bg-[#c778dd]/10 hover:text-white"
        >
          Contact me!!
        </Button>
      </div>
      <div className="grid min-w-0 grid-cols-1 lg:grid-rows-[386px_auto]">
        <div className="relative grid h-auto min-h-[300px] w-full max-w-[469px] grid-cols-1 grid-rows-1 sm:min-h-[386px]">
          <div className="z-0 col-start-1 row-start-1 grid h-full w-full grid-cols-1 grid-rows-1">
            <img
              className="col-start-1 row-start-1 mt-[123px] h-[116px] w-[78px] self-start"
              alt="Union"
              src="/union-2.svg"
            />
            <img
              className="col-start-1 row-start-1 ml-[76px] mt-0 h-[118px] w-20 self-start"
              alt="Union"
              src="/union-3.svg"
            />
          </div>
          <img
            className="z-10 col-start-1 row-start-1 h-auto w-full max-w-[457px] self-start justify-self-end object-contain sm:h-[386px] sm:w-[457px]"
            alt="Image"
            src="/image-1.png"
          />
          <div className="z-20 col-start-1 row-start-1 ml-auto mt-[246px] mr-4 grid h-[84px] w-[84px] grid-rows-5 content-between sm:mr-4">
            {dotRows.map((row) => (
              <div
                key={row.id}
                className="flex w-full items-center justify-between"
              >
                {row.dots.map((dot) => (
                  <span key={dot} className="h-1 w-1 rounded-sm bg-gray" />
                ))}
              </div>
            ))}
          </div>
        </div>
        <aside className="z-30 flex w-full max-w-[402px] items-center gap-2.5 border border-[#abb2bf] bg-app-background p-2 lg:ml-[31px]">
          <span
            aria-hidden="true"
            className="h-4 w-4 shrink-0 border border-[#c778dd] bg-app-primary"
          />
          <p className="[font-family:'Fira_Code',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-gray">
            <span className="font-medium text-[#abb2bf]">
              Currently working on{" "}
            </span>
            <span className="font-semibold text-white">Portfolio</span>
          </p>
        </aside>
      </div>
    </section>
  );
};
