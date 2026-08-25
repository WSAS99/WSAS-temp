import { Card, CardContent } from "../../../../components/ui/card";

const skillGroups = [
  {
    title: "Languages",
    rows: [
      ["TypeScript", "Lua"],
      ["Python", "JavaScript"],
    ],
    className: "col-start-1 row-start-1",
    lineSrc: "/line-13.svg",
  },
  {
    title: "Databases",
    rows: [["SQLite", "PostgreSQL"], ["Mongo"]],
    className: "col-start-2 row-start-1",
    lineSrc: "/line-13-2.svg",
  },
  {
    title: "Tools",
    rows: [
      ["VSCode", "Neovim", "Linux"],
      ["Figma", "XFCE", "Arch"],
      ["Git", "Font Awesome"],
    ],
    className: "col-start-3 row-start-1",
    lineSrc: "/line-13.svg",
  },
  {
    title: "Other",
    rows: [
      ["HTML", "CSS", "EJS", "SCSS"],
      ["REST", "Jinja"],
    ],
    className: "col-start-2 row-start-2 mt-[29px]",
    lineSrc: "/line-13-2.svg",
  },
  {
    title: "Frameworks",
    rows: [
      ["React", "Vue"],
      ["Disnake", "Discord.js"],
      ["Flask", "Express.js"],
    ],
    className: "col-start-3 row-start-2 mt-[29px]",
    lineSrc: "/line-13.svg",
  },
];

const dotGrid = Array.from({ length: 25 });

const DotPattern = () => (
  <div className="grid h-[63px] w-[63px] grid-cols-5 grid-rows-5 place-items-center">
    {dotGrid.map((_, index) => (
      <span
        key={index}
        aria-hidden="true"
        className="h-1 w-1 rounded-sm bg-gray"
      />
    ))}
  </div>
);

export const SkillsSection = (): JSX.Element => {
  return (
    <section
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-[1024px] [font-family:'Fira_Code',Helvetica]"
    >
      <header className="flex w-full max-w-[391px] items-center gap-4">
        <h2
          id="skills-heading"
          className="m-0 flex text-[32px] font-medium leading-[normal] tracking-[0]"
        >
          <span className="text-app-primary">#</span>
          <span className="text-white">skills</span>
        </h2>
        <img
          className="h-px min-w-0 flex-1"
          alt="Line stroke"
          src="/line-7--stroke-.svg"
        />
      </header>
      <div className="mt-[54px] grid grid-cols-1 gap-12 lg:grid-cols-[377px_minmax(0,584px)] lg:gap-[63px]">
        <div
          aria-hidden="true"
          className="relative h-[282px] w-full max-w-[349px]"
        >
          <div className="absolute left-0 top-[38px]">
            <DotPattern />
          </div>
          <div className="absolute left-[177px] top-[143px]">
            <DotPattern />
          </div>
          <div className="absolute left-[227px] top-0 h-[86px] w-[86px] border border-solid border-[#abb2bf]" />
          <div className="absolute left-[297px] top-[193px] h-[52px] w-[52px] border border-solid border-[#abb2bf]" />
          <img
            className="absolute left-3.5 top-[169px] h-[114px] w-[114px]"
            alt="Logo"
            src="/logo.png"
          />
        </div>
        <div className="grid w-full grid-cols-1 items-start gap-x-4 gap-y-0 sm:grid-cols-[178px_178px_196px]">
          {skillGroups.map((group) => (
            <Card
              key={group.title}
              className={`w-full rounded-none border border-solid border-[#abb2bf] bg-transparent py-2 shadow-none ${group.className}`}
            >
              <CardContent className="p-0">
                <h3 className="px-2 text-base font-semibold leading-[normal] tracking-[0] text-white">
                  {group.title}
                </h3>
                <img
                  className="mt-2 h-px w-full"
                  alt="Line"
                  src={group.lineSrc}
                />
                <div className="flex flex-col items-start gap-2 px-2 pt-2">
                  {group.rows.map((row, rowIndex) => (
                    <div
                      key={`${group.title}-${rowIndex}`}
                      className="flex flex-wrap items-start gap-x-2 gap-y-0"
                    >
                      {row.map((skill) => (
                        <span
                          key={skill}
                          className="text-base font-normal leading-[normal] tracking-[0] text-gray"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
