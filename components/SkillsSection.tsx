import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-mortar max-w-5xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section"
    >
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-laurel-gold uppercase mb-gutter-xl">
        The Armory
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="border border-mortar-light bg-surface-elevated p-gutter-lg rounded-none"
          >
            <h3 className="font-label text-label-lg text-laurel-gold uppercase mb-gutter-md">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-gutter-sm">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full border border-mortar-light text-travertine-stone font-label text-label-sm uppercase"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
