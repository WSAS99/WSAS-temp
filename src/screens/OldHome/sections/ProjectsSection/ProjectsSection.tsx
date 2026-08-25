import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const projects = [
  {
    title: "ChertNodes",
    description: "Minecraft servers hosting",
    image: "/rectangle-22.png",
    technologies: [["HTML", "SCSS", "Python", "Flask"]],
    actions: [
      { label: "Live <~>", variant: "primary" },
      { label: "Cached >=", variant: "secondary" },
    ],
  },
  {
    title: "ProtectX",
    description: "Discord anti-crash bot",
    image: "/rectangle-22-1.png",
    technologies: [
      ["React", "Express", "Discord.js", "Node.js"],
      ["HTML", "SCSS", "Python", "Flask"],
    ],
    actions: [{ label: "Live <~>", variant: "primary" }],
  },
  {
    title: "Kahoot Answers Viewer",
    description: "Get answers to your kahoot quiz",
    image: "/rectangle-22-2.png",
    technologies: [["CSS", "Express", "Node.js"]],
    actions: [{ label: "Live <~>", variant: "primary" }],
  },
];

export const ProjectsSection = (): JSX.Element => {
  return (
    <section
      aria-labelledby="projects-heading"
      className="flex w-full max-w-[1027px] flex-col gap-12"
    >
      <header className="flex w-full items-start justify-between gap-6">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <h2
            id="projects-heading"
            className="[font-family:'Fira_Code',Helvetica] text-[32px] font-medium leading-[normal] tracking-[0] text-white"
          >
            <span className="text-app-primary">#</span>projects
          </h2>
          <img
            className="h-px min-w-0 flex-1"
            alt=""
            aria-hidden="true"
            src="/line-7--stroke-.svg"
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          className="h-auto shrink-0 p-0 pt-2.5 [font-family:'Fira_Code',Helvetica] text-base font-medium leading-[normal] tracking-[0] text-white hover:bg-transparent hover:text-app-primary"
        >
          View all ~~&gt;
        </Button>
      </header>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.title}
            className="overflow-hidden rounded-none border-[#abb2bf] bg-transparent text-inherit shadow-none"
          >
            <CardContent className="p-0">
              <img
                className="h-[202px] w-full border-b border-[#abb2bf] object-cover"
                alt={project.title}
                src={project.image}
              />
              <div className="border-b border-[#abb2bf]">
                {project.technologies.map((technologyGroup, groupIndex) => (
                  <div
                    key={`${project.title}-technology-group-${groupIndex}`}
                    className="flex flex-wrap items-start gap-x-2 px-2 py-2 [font-family:'Fira_Code',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-gray"
                  >
                    {technologyGroup.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-start gap-4 p-4">
                <h3 className="[font-family:'Fira_Code',Helvetica] text-2xl font-medium leading-[normal] tracking-[0] text-white">
                  {project.title}
                </h3>
                <p className="[font-family:'Fira_Code',Helvetica] text-base font-normal leading-[normal] tracking-[0] text-gray">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-start gap-4">
                  {project.actions.map((action) => (
                    <Button
                      key={action.label}
                      type="button"
                      variant="outline"
                      className={`h-auto rounded-none border px-4 py-2 [font-family:'Fira_Code',Helvetica] text-base font-medium leading-[normal] tracking-[0] shadow-none ${
                        action.variant === "primary"
                          ? "border-[#c778dd] text-white hover:border-[#c778dd] hover:bg-[#c778dd]/10 hover:text-white"
                          : "border-[#abb2bf] text-gray hover:border-[#abb2bf] hover:bg-[#abb2bf]/10 hover:text-gray"
                      }`}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
