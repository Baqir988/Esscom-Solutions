"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import type { NavigationItem } from "@/types/site";
import type { SolutionNavigation } from "@/types/solution";
import { useMobileNavigation } from "@/hooks/use-mobile-navigation";
import { Container } from "@/components/ui/container";
import { SolutionIcon } from "@/components/ui/solution-icon";
import { Wordmark } from "./wordmark";
import { useHydrated } from "@/hooks/use-hydrated";

type Category = { id: string; shortTitle: string };
const categoryHref = (id: string) => `/products/category/${id}/`;

/** Menu data arrives as props so page content is never bundled into the browser script. */
export function Navbar({ navigation, solutions, categories }: { navigation: NavigationItem[]; solutions: SolutionNavigation[]; categories: Category[] }) {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<{ id: string; path: string } | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const disclosure = useRef<HTMLDivElement | null>(null);
  const { isOpen, open, close, triggerRef, dialogRef } = useMobileNavigation();
  // A menu belongs to the page it was opened on, so navigation always closes it.
  const menuId = openMenu?.path === pathname ? openMenu.id : null;
  const active = (href: string) =>
    href === "/" ? pathname === "/" : `${pathname.replace(/\/$/, "")}/`.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuId) return;
    const outside = (event: PointerEvent) => {
      if (!disclosure.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      disclosure.current?.querySelector("button")?.focus();
      setOpenMenu(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuId]);

  const disclosureItem = (item: NavigationItem, id: string, label: string, children: React.ReactNode) => (
    <div
      className={`nav-disclosure ${id}-nav`}
      key={item.href}
      ref={(element) => { if (menuId === id) disclosure.current = element; }}
      // Safari reports no new focus target when a link is clicked. Closing then would hide the link before the click lands.
      onBlur={(event) => { if (menuId === id && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null); }}
    >
      <div className="solutions-nav">
        <Link href={item.href} className="nav-link" aria-current={active(item.href) ? "page" : undefined} onClick={() => setOpenMenu(null)}>{item.label}</Link>
        <button
          type="button"
          className="dropdown-trigger"
          disabled={!hydrated}
          aria-label={label}
          aria-expanded={menuId === id}
          aria-controls={`${id}-dropdown`}
          onClick={() => setOpenMenu(menuId === id ? null : { id, path: pathname })}
        >
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>
      <div id={`${id}-dropdown`} className={`solutions-dropdown ${id}-dropdown`} hidden={menuId !== id}>{children}</div>
    </div>
  );

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <Container className="header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) =>
            item.href === "/solutions/" ? disclosureItem(item, "solutions", "Solution categories", <>
              <p className="eyebrow">Solutions</p>
              {solutions.map((solution) => (
                <Link href={solution.href} key={solution.slug} aria-current={active(solution.href) ? "page" : undefined} onClick={() => setOpenMenu(null)}>
                  <SolutionIcon name={solution.icon} size={20} />
                  <span>{solution.shortTitle}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </>) : item.href === "/products/" ? disclosureItem(item, "products", "Product categories", <>
              <p className="eyebrow">Product categories</p>
              {categories.map((category) => (
                <Link href={categoryHref(category.id)} key={category.id} aria-current={active(categoryHref(category.id)) ? "page" : undefined} onClick={() => setOpenMenu(null)}>
                  <span>{category.shortTitle}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </>) : (
              <Link key={item.href} href={item.href} className="nav-link" aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>
            ),
          )}
        </nav>
        <Link href="/contact/#enquiry" className="button button-primary header-cta">Get a quote</Link>
        <button
          className="menu-toggle"
          type="button"
          ref={triggerRef}
          disabled={!hydrated}
          onClick={open}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label="Open navigation"
        >
          <Menu size={25} aria-hidden="true" />
        </button>
        <dialog
          ref={dialogRef}
          id="mobile-navigation"
          className="mobile-dialog"
          aria-labelledby="mobile-navigation-title"
          onCancel={(event) => { event.preventDefault(); close(); }}
          onClose={() => { if (isOpen) close(); }}
        >
          <div className="mobile-dialog-header">
            <span id="mobile-navigation-title">Navigation</span>
            <button type="button" className="menu-toggle" onClick={close} aria-label="Close navigation" autoFocus>
              <X size={25} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <div key={item.href}>
                <Link href={item.href} className="mobile-nav-link" aria-current={active(item.href) ? "page" : undefined} onClick={close}>
                  {item.label}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                {item.href === "/solutions/" && (
                  <div className="mobile-solutions">
                    {solutions.map((solution) => (
                      <Link href={solution.href} key={solution.slug} aria-current={active(solution.href) ? "page" : undefined} onClick={close}>{solution.shortTitle}</Link>
                    ))}
                  </div>
                )}
                {item.href === "/products/" && (
                  <div className="mobile-solutions mobile-product-categories">
                    {categories.map((category) => (
                      <Link href={categoryHref(category.id)} key={category.id} aria-current={active(categoryHref(category.id)) ? "page" : undefined} onClick={close}>{category.shortTitle}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link href="/contact/#enquiry" className="button button-primary" onClick={close}>Get a quote</Link>
        </dialog>
      </Container>
    </header>
  );
}
