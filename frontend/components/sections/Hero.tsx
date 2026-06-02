import ScrollLink from "../ui/ScrolltoFormButtom";

import { HeroData } from "@/types/hero";

export default function Hero({
  title,
  subtitle,
  badge,
  showButtons,
  buttons,
}: HeroData) {
  return (
    <section className="bg-[#0c253e] text-white py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">

        <span className="bg-teal-700 text-xs md:text-sm px-4 py-1 rounded-full">
          {badge}
        </span>

        <h1 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
          {title}
        </h1>

        <p className="mt-6 text-gray-300 max-w-2xl text-sm md:text-base">
          {subtitle}
        </p>

        {showButtons && buttons && (
          <div className="mt-8 flex flex-col sm:flex-row gap-4">

            {buttons.map((button) => (
              <ScrollLink
                key={button.id}
                href={button.href}
                targetId={button.targetId}
                path={button.path}
                className={
                  button.variant === "primary"
                    ? "bg-teal-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-400 text-center"
                    : "border border-gray-400 px-6 py-3 rounded-lg hover:bg-white hover:text-black text-center"
                }
              >
                {button.label}
              </ScrollLink>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}