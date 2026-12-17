import type { CatalogFilters, CatalogItem, CatalogSort, Project } from "../types/catalog";
export const defaultCatalogFilters: CatalogFilters = {
  search: "",
  category: "all",
  sort: "name-asc",
};
const sorts: CatalogSort[] = ["name-asc", "name-desc", "category"];
export const maxCompare = 3;

const compare = (a: string, b: string) =>
  a.localeCompare(b, "en", { sensitivity: "base", numeric: true });
export function filterCatalog(items: CatalogItem[], filters: CatalogFilters) {
  const terms = filters.search
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  return items
    .filter((item) => {
      const text = [
        item.name,
        item.category,
        item.model ?? "",
        item.description,
        ...item.keywords,
        ...(item.specs ?? []).map((spec) => `${spec.label} ${spec.value}`),
      ]
        .join(" ")
        .toLowerCase();
      return (
        (filters.category === "all" || item.categoryId === filters.category) &&
        terms.every((term) => text.includes(term))
      );
    })
    .sort((a, b) =>
      filters.sort === "category"
        ? compare(a.category, b.category) ||
          compare(a.name, b.name) ||
          compare(a.id, b.id)
        : (filters.sort === "name-desc" ? -1 : 1) *
          (compare(a.name, b.name) || compare(a.id, b.id)),
    );
}
export function catalogCategories(items: CatalogItem[]) {
  return Array.from(
    new Map(
      items.map((item) => [
        item.categoryId,
        { id: item.categoryId, name: item.category },
      ]),
    ).values(),
  ).sort((a, b) => compare(a.name, b.name));
}

/** Filters and compared products are kept in the page address, so a view can be shared or bookmarked. */
export type CatalogState = CatalogFilters & { compare: string[] };
export function catalogStateFromQuery(query: string, items: CatalogItem[]): CatalogState {
  const params = new URLSearchParams(query);
  const category = params.get("category") ?? "";
  const sort = params.get("sort") as CatalogSort;
  const compared = (params.get("compare") ?? "").split(",").flatMap((id) => items.find((item) => item.id === id && item.specs?.length) ?? []);
  return {
    search: (params.get("q") ?? "").slice(0, 100),
    category: items.some((item) => item.categoryId === category) ? category : "all",
    sort: sorts.includes(sort) ? sort : "name-asc",
    compare: [...new Set(compared.filter((item) => item.categoryId === compared[0].categoryId).map((item) => item.id))].slice(0, maxCompare),
  };
}
export function catalogQuery(state: CatalogState) {
  const params = new URLSearchParams();
  if (state.search.trim()) params.set("q", state.search.trim());
  if (state.category !== "all") params.set("category", state.category);
  if (state.sort !== "name-asc") params.set("sort", state.sort);
  if (state.compare.length) params.set("compare", state.compare.join(","));
  // Commas are safe in a query string and keep shared links readable.
  return params.toString().replaceAll("%2C", ",");
}
/** Products can only be compared with others from the same category, so a new category starts a new list. */
export function toggleCompare(selected: string[], item: CatalogItem, items: CatalogItem[]) {
  if (selected.includes(item.id)) return selected.filter((id) => id !== item.id);
  const sameCategory = selected.filter((id) => items.find((entry) => entry.id === id)?.categoryId === item.categoryId);
  return sameCategory.length >= maxCompare ? sameCategory : [...sameCategory, item.id];
}

/** Single quantities that can be drawn as bars. Ranges, sizes and multi-value text are left as text. */
const measurable = new Set(["Fingerprint capacity", "Face capacity", "Card capacity", "Log capacity", "Resolution", "Infrared LEDs", "Infrared range", "Item (PLU) capacity"]);
export function specNumber(label: string, value: string) {
  if (!measurable.has(label)) return undefined;
  const match = value.match(/^([\d,]+(?:\.\d+)?)(?![\d–-])/);
  return match ? Number(match[1].replaceAll(",", "")) : undefined;
}
export function compareRows(items: CatalogItem[]) {
  const labels = [...new Set(items.flatMap((item) => (item.specs ?? []).map((spec) => spec.label)))];
  return labels.map((label) => {
    const values = items.map((item) => item.specs?.find((spec) => spec.label === label)?.value);
    const numbers = values.map((value) => (value ? specNumber(label, value) : undefined));
    const largest = Math.max(0, ...numbers.map((value) => value ?? 0));
    const known = numbers.filter((value) => value !== undefined).length;
    return {
      label,
      values,
      differs: new Set(values).size > 1,
      /** Bar length as a percentage of the largest value, when at least two products can be measured. */
      bars: values.map((_, index) => (known > 1 && numbers[index] !== undefined ? Math.round((numbers[index]! / largest) * 100) : undefined)),
    };
  });
}

export function filterProjects(
  items: Project[],
  solution: string,
  industry: string,
) {
  return items.filter(
    (item) =>
      (solution === "all" || item.solutionIds.includes(solution)) &&
      (industry === "all" || item.industry === industry),
  );
}
