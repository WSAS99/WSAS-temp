import { Reveal } from "./Reveal";

interface SectionEyebrowProps {
  label: string;
}

export const SectionEyebrow = ({ label }: SectionEyebrowProps): JSX.Element => {
  return (
    <div className="mb-10 flex items-center gap-4">
      <Reveal variant="fade" as="span" className="font-mono text-xs uppercase tracking-wider text-zinc-400">
        {label}
      </Reveal>
      <Reveal variant="line" delay={80} className="h-px flex-1 bg-zinc-900" />
    </div>
  );
};
