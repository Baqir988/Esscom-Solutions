"use client";
import Link from "next/link";
import type { Ref } from "react";
import { X } from "lucide-react";
import type { CatalogItem } from "@/types/catalog";
import { compareRows } from "@/lib/catalog";
import { ApprovedImage } from "@/components/ui/approved-image";

/** Side-by-side specifications. Differences are marked with both colour and a text label. */
export function CompareDialog({ items, ref }: { items: CatalogItem[]; ref: Ref<HTMLDialogElement> }) {
  const rows = compareRows(items);
  return (
    <dialog
      ref={ref}
      className="compare-dialog"
      aria-labelledby="compare-title"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    >
      <div className="compare-dialog-inner">
        <div className="compare-dialog-header">
          <div>
            <h2 id="compare-title">Compare products</h2>
            <p>Rows marked “Different” are where these models do not match.</p>
          </div>
          <form method="dialog"><button className="icon-button" aria-label="Close comparison"><X size={22} aria-hidden="true" /></button></form>
        </div>
        <div className="compare-scroll" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Specification</span></th>
                {items.map((item) => (
                  <th scope="col" key={item.id}>
                    <span className="compare-image"><ApprovedImage image={item.image && { ...item.image, alt: "" }} label={item.name} visual={item.visual} sizes="160px" /></span>
                    <Link href={item.href}>{item.name}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className={row.differs ? "is-different" : undefined}>
                  <th scope="row">{row.label}{row.differs && <span className="difference-tag">Different</span>}</th>
                  {row.values.map((value, index) => (
                    <td key={items[index].id}>
                      {value ?? <span className="compare-missing">Not listed</span>}
                      {row.bars[index] !== undefined && <span className="spec-bar" aria-hidden="true"><span style={{ width: `${row.bars[index]}%` }} /></span>}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">Next step</th>
                {items.map((item) => <td key={item.id}>{item.quoteHref && <Link className="button button-quiet" href={item.quoteHref} rel="nofollow" prefetch={false}>Request quote</Link>}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="spec-note">Specifications may vary by model. Contact us to confirm before ordering.</p>
      </div>
    </dialog>
  );
}
