import Reveal from "@/components/ui/Reveal";

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <Reveal className="max-w-2xl mx-auto mb-12 text-center">
      <p className="nash-eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-balance"
      >
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {subtitle}
      </p>}
    </Reveal>
  );
}
