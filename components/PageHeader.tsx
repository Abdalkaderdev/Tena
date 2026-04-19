import { WatercolorWash, WaveDivider } from "./WatercolorWash";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden">
      <WatercolorWash variant="deep" />
      <div className="relative mx-auto max-w-content px-6 pb-16 pt-12 text-center md:pb-20 md:pt-16 lg:px-10">
        <p className="font-sans text-xs uppercase tracking-widest text-sea-deep/80">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-5xl text-ink md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-prose font-serif text-lg italic text-ink/75 md:text-xl">
            {subtitle}
          </p>
        )}
        <div className="divider !my-6" />
      </div>
      <WaveDivider />
    </header>
  );
}
