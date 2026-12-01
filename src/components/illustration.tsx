import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils";

// The baole.space illustrations have an opaque light background (~#F5F5FA)
// baked in. On the library's dark surfaces we present them on a matching
// rounded "plate" with a soft indigo/teal glow so the light square reads as an
// intentional card instead of a pasted image.
const illustrationVariants = cva(
  "relative inline-flex shrink-0 select-none overflow-hidden",
  {
    variants: {
      size: {
        sm: "h-32 w-32 rounded-2xl",
        md: "h-44 w-44 rounded-[1.75rem]",
        lg: "h-60 w-60 rounded-[2rem]",
      },
      plate: {
        true: [
          "bg-[#F5F5FA]",
          "shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_24px_48px_-20px_rgba(88,84,206,0.55),0_12px_32px_-18px_rgba(40,181,173,0.45)]",
          // Hairline drawn above the image so the plate edge stays visible on
          // light surfaces too.
          "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-black/5",
        ],
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      plate: true,
    },
  },
);

export interface IllustrationProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof illustrationVariants> {
  /** Image URL — a bundled preset (e.g. `notFoundIllustration`) or your own asset. */
  src: string;
  /** Alternative text. Empty (decorative) by default because the title carries the meaning. */
  alt?: string;
}

const Illustration = React.forwardRef<HTMLDivElement, IllustrationProps>(
  ({ className, size, plate, src, alt = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(illustrationVariants({ size, plate }), className)}
        aria-hidden={alt ? undefined : true}
        {...props}
      >
        <img
          src={src}
          alt={alt}
          width={480}
          height={480}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>
    );
  },
);
Illustration.displayName = "Illustration";

export { Illustration, illustrationVariants };
