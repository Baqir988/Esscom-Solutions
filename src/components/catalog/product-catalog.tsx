"use client";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GitCompareArrows, RotateCcw, Search, SearchX, X } from "lucide-react";
import type { CatalogItem, CatalogSort } from "@/types/catalog";
import {
  catalogCategories,
  catalogQuery,
  catalogStateFromQuery,
  defaultCatalogFilters,
  filterCatalog,
  maxCompare,
  toggleCompare,
  type CatalogState,
} from "@/lib/catalog";
import { ProductCard } from "./product-card";
import { CompareDialog } from "./compare-dialog";
import { useHydrated } from "@/hooks/use-hydrated";

const initialState: CatalogState = { ...defaultCatalogFilters, compare: [] };
const pageSize = 24;

/** The full, unfiltered catalog is in the HTML. Filters from the address are applied once the page is interactive. */
export function ProductCatalog({ items }: { items: CatalogItem[] }) {
  const [state, setState] = useState(initialState);
  const latest = useRef(state);
  const update = (next: CatalogState) => {
    latest.current = next;
    setState(next);
    const search = catalogQuery(next);
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  };
  const followAddress = useCallback(() => {
    const fromAddress = catalogStateFromQuery(window.location.search, items);
    if (catalogQuery(fromAddress) === catalogQuery(latest.current)) return;
    latest.current = fromAddress;
    setState(fromAddress);
  }, [items]);
  return (
    <>
      {/* Kept apart from the list, so only this empty part waits for the address and the list is not drawn twice. */}
      <Suspense fallback={null}><AddressWatcher onChange={followAddress} /></Suspense>
      <CatalogView items={items} state={state} update={update} />
    </>
  );
}

/** Reports the first address and every later change, such as clicking "Products" in the menu. */
function AddressWatcher({ onChange }: { onChange: () => void }) {
  const query = useSearchParams()?.toString() ?? "";
  useEffect(() => onChange(), [query, onChange]);
  return null;
}

function CatalogView({ items, state, update }: { items: CatalogItem[]; state: CatalogState; update: (next: CatalogState) => void }) {
  const hydrated = useHydrated();
  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const categories = useMemo(() => catalogCategories(items), [items]);
  const { search, category, sort, compare } = state;
  const results = useMemo(() => filterCatalog(items, { search, category, sort }), [items, search, category, sort]);
  // "Show more" starts again whenever the filters change.
  const filterKey = [search, category, sort].join("|");
  const [shown, setShown] = useState({ key: filterKey, count: pageSize });
  const visible = results.slice(0, shown.key === filterKey ? shown.count : pageSize);
  const compared = compare.flatMap((id) => items.find((item) => item.id === id) ?? []);
  const changed = search !== "" || category !== "all" || sort !== "name-asc";
  const reset = () => {
    update({ ...initialState, compare });
    searchRef.current?.focus();
  };
  return (
    <div className="catalog-browser" id="catalog-browser">
      <div className="catalog-toolbar" role="search" aria-label="Product catalog">
        <div className="filter-field search-field">
          <label htmlFor="catalog-search">Search products</label>
          <div className="search-input">
            <Search size={19} aria-hidden="true" />
            <input
              ref={searchRef}
              id="catalog-search"
              disabled={!hydrated}
              type="search"
              placeholder="Name, model or use…"
              value={search}
              onChange={(event) => update({ ...state, search: event.target.value })}
              aria-controls="catalog-results"
            />
          </div>
        </div>
        <div className="filter-field">
          <label htmlFor="catalog-sort">Sort by</label>
          <select
            id="catalog-sort"
            disabled={!hydrated}
            value={sort}
            onChange={(event) => update({ ...state, sort: event.target.value as CatalogSort })}
            aria-controls="catalog-results"
          >
            <option value="name-asc">Name: A–Z</option>
            <option value="name-desc">Name: Z–A</option>
            <option value="category">Category</option>
          </select>
        </div>
        <div className="filter-chips" role="group" aria-label="Filter by category">
          {[{ id: "all", name: "All" }, ...categories].map((option) => (
            <button
              type="button"
              key={option.id}
              className="chip"
              aria-pressed={category === option.id}
              onClick={() => update({ ...state, category: option.id })}
            >
              {option.name}
            </button>
          ))}
        </div>
      </div>
      <div className="results-bar">
        <p role="status" aria-live="polite" aria-atomic="true">
          <strong>{results.length}</strong> of {items.length} products
          {search.trim() && <> matching “{search.trim()}”</>}
        </p>
        <button type="button" className="filter-reset" onClick={reset} disabled={!changed}>
          <RotateCcw size={16} aria-hidden="true" />
          Clear filters
        </button>
      </div>
      <div id="catalog-results">
        {results.length ? (
          <div className="equipment-grid">
            {visible.map((item) => {
              const selected = compare.includes(item.id);
              const full = !selected && compared.length >= maxCompare && compared[0]?.categoryId === item.categoryId;
              return (
                <ProductCard
                  key={item.id}
                  item={item}
                  action={item.specs?.length ? (
                    <label className="compare-toggle">
                      <input
                        type="checkbox"
                        checked={selected}
                        disabled={!hydrated || full}
                        onChange={() => update({ ...state, compare: toggleCompare(compare, item, items) })}
                      />
                      <span>{full ? `Compare (${maxCompare} chosen)` : "Compare"}<span className="sr-only"> {item.name}</span></span>
                    </label>
                  ) : undefined}
                />
              );
            })}
          </div>
        ) : (
          <div className="collection-empty">
            <SearchX size={34} strokeWidth={1.5} aria-hidden="true" />
            <h3>No matching products.</h3>
            <p>Try a shorter word or another category. If you cannot find what you need, send us a message and we will check for you.</p>
            <button className="button button-primary" type="button" onClick={reset}>Reset search & filters</button>
          </div>
        )}
        {visible.length < results.length && (
          <div className="show-more">
            <button type="button" className="button button-secondary" disabled={!hydrated} onClick={() => setShown({ key: filterKey, count: visible.length + pageSize })}>
              Show more products ({results.length - visible.length} left)
            </button>
          </div>
        )}
      </div>
      {compared.length > 0 && (
        <div className="compare-tray" role="region" aria-label="Products to compare">
          <ul>
            {compared.map((item) => (
              <li key={item.id}>
                {item.model || item.name}
                <button type="button" aria-label={`Remove ${item.name} from comparison`} onClick={() => update({ ...state, compare: compare.filter((id) => id !== item.id) })}><X size={14} aria-hidden="true" /></button>
              </li>
            ))}
          </ul>
          <button type="button" className="button button-primary" disabled={compared.length < 2} onClick={() => dialogRef.current?.showModal()}>
            <GitCompareArrows size={17} aria-hidden="true" />
            {compared.length < 2 ? "Choose one more" : `Compare ${compared.length}`}
          </button>
        </div>
      )}
      <CompareDialog items={compared} ref={dialogRef} />
    </div>
  );
}
