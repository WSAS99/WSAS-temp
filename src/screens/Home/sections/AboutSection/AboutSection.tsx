import { Button } from "../../../../components/ui/button";

const aboutParagraphs = [
  "Hello, i'm Elias!",
  "I'm a self-taught front-end developer based in Kyiv, Ukraine. I can develop responsive websites from scratch and raise them into modern user-friendly web experiences.",
  "Transforming my creativity and knowledge into a websites has been my passion for over a year. I have been helping various clients to establish their presence online. I always strive to learn about the newest technologies and frameworks.",
];

const dotMatrices = [
  {
    className: "absolute left-0 top-[59px] h-[84px] w-[84px]",
    columns: 5,
    rows: 5,
  },
  {
    className: "absolute left-[223px] top-[279px] h-14 w-[104px]",
    columns: 5,
    rows: 4,
  },
];

const DotMatrix = ({
  className,
  columns,
  rows,
}: {
  className: string;
  columns: number;
  rows: number;
}): JSX.Element => (
  <div
    aria-hidden="true"
    className={`grid ${className}`}
    style={{
      gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
    }}
  >
    {Array.from({ length: columns * rows }, (_, index) => (
      <span
        key={index}
        className="place-self-center h-1 w-1 rounded-sm bg-gray"
      />
    ))}
  </div>
);

export const AboutSection = (): JSX.Element => {
  return (
    <section
      aria-labelledby="about-me-heading"
      className="mx-auto w-full max-w-[1025px]"
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,517px)_minmax(0,343px)] md:justify-between md:gap-8">
        <article className="flex min-w-0 flex-col gap-[27px]">
          <header className="flex w-full max-w-[516px] items-center gap-4">
            <h2
              id="about-me-heading"
              className="[font-family:'Fira_Code',Helvetica] text-[32px] font-medium leading-normal tracking-[0] text-white"
            >
              <span className="text-app-primary">#</span>
              about-me
            </h2>
            <img
              className="h-px min-w-0 flex-1"
              alt=""
              aria-hidden="true"
              src="/line-7--stroke-.svg"
            />
          </header>
          <div className="flex max-w-[515px] flex-col gap-[27px]">
            <div className="[font-family:'Fira_Code',Helvetica] text-base font-normal leading-[26px] tracking-[0] text-gray">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="mb-[26px] last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              className="h-[37px] w-[148px] rounded-none border-[#c778dd] bg-transparent px-4 py-2 [font-family:'Fira_Code',Helvetica] text-base font-medium leading-normal tracking-[0] text-white hover:border-[#c778dd] hover:bg-[#c778dd]/10 hover:text-white"
            >
              Read more -&gt;
            </Button>
          </div>
        </article>
        <figure className="relative mx-auto h-[508px] w-[343px] max-w-full md:mx-0">
          <img
            className="absolute left-1 top-0 h-[507px] w-[339px] object-cover"
            alt="Image"
            src="/image.png"
          />
          {dotMatrices.map((matrix) => (
            <DotMatrix
              key={matrix.className}
              className={matrix.className}
              columns={matrix.columns}
              rows={matrix.rows}
            />
          ))}

          <img
            className="absolute bottom-0 left-12 h-px w-[271px]"
            alt=""
            aria-hidden="true"
            src="/line-7--stroke-.svg"
          />
        </figure>
      </div>
    </section>
  );
};
