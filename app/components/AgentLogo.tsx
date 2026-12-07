import { SiClaude, SiOpenai } from "react-icons/si";

/** Logos bundled locally, in their brand colour. Anything else is treated as
 *  a simpleicons.org slug (brand colour in light mode, white in dark mode);
 *  tools with no logo get a monogram. */
const bundled = {
  claude: { Icon: SiClaude, color: "#D97757" },
  openai: { Icon: SiOpenai, color: "#10A37F" },
} as const;

export function AgentLogo({ logo, name, className = "h-5 w-5" }: { logo?: string; name: string; className?: string }) {
  if (logo && logo in bundled) {
    const { Icon, color } = bundled[logo as keyof typeof bundled];
    return <Icon className={className} style={{ color }} aria-label={name} />;
  }
  if (logo) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://cdn.simpleicons.org/${logo}`} alt={name} className={`${className} dark:hidden`} loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://cdn.simpleicons.org/${logo}/white`} alt={name} className={`${className} hidden dark:block`} loading="lazy" />
      </>
    );
  }
  return <span className="font-mono text-sm" aria-hidden="true">{name.charAt(0)}</span>;
}
