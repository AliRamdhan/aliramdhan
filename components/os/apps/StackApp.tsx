import { stack } from "@/data/portfolio";

export function StackApp() {
  return (
    <div className="space-y-6 p-5 md:p-7">
      {stack.map((group) => (
        <section key={group.title}>
          <h3 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-base-content/50 uppercase">{group.title}</h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="group flex items-center gap-2 rounded-field border border-base-content/10 bg-base-200/60 px-3 py-2 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10"
              >
                {Icon ? (
                  <Icon className="size-4 text-base-content/60 transition-colors group-hover:text-primary" aria-hidden />
                ) : (
                  <span className="size-1.5 rounded-full bg-secondary" aria-hidden />
                )}
                {name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
