import { exploreGroups } from "../data/starterTitles";

interface ExploreProps {
  onSearch: (title: string) => void;
}

function Explore({ onSearch }: ExploreProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-20">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Explore</h1>
      <p className="mt-4 max-w-xl text-lg text-neutral-600">
        Not sure where to start? Pick a film and we’ll find similar ones.
      </p>

      <div className="mt-12 space-y-12">
        {exploreGroups.map((group) => (
          <section key={group.label}>
            <h2 className="font-display text-2xl font-bold">{group.label}</h2>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {group.titles.map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => onSearch(title)}
                  className="group flex items-center justify-between rounded-xl border border-yellow-100 bg-white px-5 py-4 text-left transition hover:border-yellow-500 hover:shadow-md"
                >
                  <span className="font-semibold">{title}</span>
                  <span
                    aria-hidden="true"
                    className="text-neutral-500 transition group-hover:translate-x-1 group-hover:text-neutral-900"
                  >
                    →
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default Explore;
