import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "ink" | "ivory" | "outline" | "outline-inverse" | "ghost" | "ghost-inverse";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap transition-all duration-500 ease-out-expo select-none disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-2 shadow-gold hover:-translate-y-0.5",
  ink: "bg-ink text-ivory hover:bg-ink-3 hover:-translate-y-0.5",
  ivory: "bg-ivory text-ink hover:bg-paper hover:-translate-y-0.5",
  outline: "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  "outline-inverse": "border border-line-inverse-strong text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
  ghost: "text-ink hover:text-gold-3",
  "ghost-inverse": "text-ivory hover:text-gold-2",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.8125rem]",
  md: "h-12 px-7 text-[0.9375rem]",
  lg: "h-14 px-9 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Sağda ok ikonu */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "gold", size = "md", arrow = false, className, children, ...rest } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          strokeWidth={1.75}
          aria-hidden
        />
      )}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {content}
    </button>
  );
}
