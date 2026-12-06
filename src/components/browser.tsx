import { attributesByGroup, attributeById, filterStays, type SortKey } from "@/data/catalog";
import { StayCard } from "@/components/stay-card";

export type BrowserState = {
  q: string;
  category: string;
  subsection: string;
  attrs: string[];
  state: string;
  sort: SortKey;
};

export function Browser({
  value,
  onChange,
  lockCategory,
  subsections,
  showFilters = true,
}: {
  value: BrowserState;
  onChange: (next: BrowserState) => void;
  lockCategory?: boolean;
  subsections?: { id: string; label: string }[];
  showFilters?: boolean;
}) {
  const results = filterStays({
    q: value.q,
    category: value.category || undefined,
    subsection: value.subsection || undefined,
    attrs: value.attrs,
    state: value.state || undefined,
    sort: value.sort,
  });

  function setGroupAttrs(groupIds: string[], selected: string[]) {
    const other = value.attrs.filter((id) => !groupIds.includes(id));
    onChange({ ...value, attrs: [...other, ...selected] });
  }

  const hasContradictions =
    (value.attrs.includes("pets") && value.attrs.includes("no-pets")) ||
    (value.attrs.includes("campfire") && value.attrs.includes("no-fires"));

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      {showFilters ? (
      <form
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
        aria-label="Filter stays"
      >
        <label className="col-span-2 flex flex-col gap-1.5 text-sm font-medium sm:col-span-3">
          Search
          <input
            value={value.q}
            onChange={(event) => onChange({ ...value, q: event.target.value })}
            placeholder="Pool, dog, Civic, billabong…"
            className="min-h-11 rounded-lg border border-line bg-card px-3 text-base font-normal text-ink"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          State
          <select
            value={value.state}
            onChange={(event) => onChange({ ...value, state: event.target.value })}
            className="min-h-11 rounded-lg border border-line bg-card px-3 text-base font-normal"
          >
            <option value="">Anywhere reviewed</option>
            <option value="ACT">ACT</option>
            <option value="NSW">New South Wales</option>
            <option value="QLD">Queensland</option>
            <option value="VIC">Victoria</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Sort
          <select
            value={value.sort}
            onChange={(event) =>
              onChange({ ...value, sort: event.target.value === "name" ? "name" : "score" })
            }
            className="min-h-11 rounded-lg border border-line bg-card px-3 text-base font-normal"
          >
            <option value="score">Highest score</option>
            <option value="name">Name</option>
          </select>
        </label>

        {subsections && subsections.length > 0 ? (
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Subsection
            <select
              value={value.subsection}
              onChange={(event) => onChange({ ...value, subsection: event.target.value })}
              className="min-h-11 rounded-lg border border-line bg-card px-3 text-base font-normal"
            >
              <option value="">All</option>
              {subsections.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.label}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        {!lockCategory ? (
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Category
            <select
              value={value.category}
              onChange={(event) => onChange({ ...value, category: event.target.value, subsection: "" })}
              className="min-h-11 rounded-lg border border-line bg-card px-3 text-base font-normal"
            >
              <option value="">All</option>
              <option value="hotel">Hotels</option>
              <option value="resort">Resorts</option>
              <option value="camping">Camping</option>
              <option value="tourist-park">Tourist parks</option>
            </select>
          </label>
        ) : null}

        <div className="col-span-2 flex flex-col gap-3 sm:col-span-3">
          {attributesByGroup().map((group) => {
            const groupIds = group.items.map((a) => a.id);
            const selected = value.attrs.filter((id) => groupIds.includes(id));
            return (
              <label key={group.group} className="flex flex-col gap-1.5 text-sm font-medium">
                {group.group}
                <select
                  multiple
                  value={selected}
                  onChange={(event) => {
                    const next = Array.from(event.target.selectedOptions).map((o) => o.value);
                    setGroupAttrs(groupIds, next);
                  }}
                  className="min-h-[6.5rem] rounded-lg border border-line bg-card px-3 py-2 text-base font-normal"
                  size={Math.min(group.items.length, 6)}
                >
                  {group.items.map((attr) => (
                    <option key={attr.id} value={attr.id}>
                      {attr.label}
                    </option>
                  ))}
                </select>
                {selected.length > 0 ? (
                  <span className="text-xs font-normal text-muted">
                    {selected.length} selected (hold Ctrl/Cmd to pick more)
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>

        {value.attrs.length > 0 ? (
          <button
            type="button"
            className="col-span-2 min-h-10 self-start text-sm font-medium text-ember sm:col-span-3"
            onClick={() => onChange({ ...value, attrs: [] })}
          >
            Clear attributes
          </button>
        ) : null}
      </form>
      ) : null}

      <div>
        <p className="mb-4 text-sm text-muted">
          <span className="tabular-nums text-ink">{results.length}</span>{" "}
          {results.length === 1 ? "stay" : "stays"}
          {value.attrs.length > 0
            ? ` with ${value.attrs.map((id) => attributeById(id)?.label ?? id).join(", ")}`
            : ""}
        </p>
        {results.length === 0 ? (
          <div className="rounded-lg border border-line bg-card p-6">
            <h2 className="font-display text-2xl">Nothing in the ledger matches.</h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              {hasContradictions
                ? "Some of these filters cancel each other out (for example pet friendly and no pets, or campfires and no campfires). Drop one of the pair."
                : "No stay in the current ledger has all of these attributes at once. Loosen a filter or clear them and try a smaller set."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {results.map((stay) => (
              <StayCard key={stay.slug} stay={stay} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
