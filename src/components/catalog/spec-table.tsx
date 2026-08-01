"use client";

import { Fragment } from "react";
import { useTranslations } from "next-intl";

import type { ProductSeries } from "@/data/catalog-types";

/**
 * Full specification table for one product series.
 *
 * The tables are wide — up to eight model columns — so the container scrolls
 * horizontally and the parameter column stays sticky. Without that, the numbers
 * lose their meaning as soon as the label scrolls out of view on a phone.
 */
export function SpecTable({ series }: { series: ProductSeries }) {
  const t = useTranslations("catalog");
  const specs = useTranslations("specs");
  const columnCount = series.columns.length;

  /** Enumerated values are translated; numbers and model codes pass through. */
  function renderValue(value: string) {
    return specs.has(`values.${value}`) ? specs(`values.${value}`) : value;
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-content-subtle lg:hidden">{t("specsHint")}</p>

      <div className="table-scroll rounded-2xl border border-line">
        <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
          <caption className="sr-only">
            {t("specsTitle")} — {t(`series.${series.nameKey}`)}
          </caption>

          <thead>
            <tr className="bg-surface-elevated">
              <th
                scope="col"
                className="sticky left-0 z-10 min-w-[9.5rem] border-b border-line bg-surface-elevated px-4 py-3 font-display text-xs font-semibold uppercase tracking-wide text-content-subtle sm:min-w-[13rem]"
              >
                {t("parameterLabel")}
              </th>
              <th
                scope="col"
                className="w-14 border-b border-line px-3 py-3 font-display text-xs font-semibold uppercase tracking-wide text-content-subtle sm:w-20"
              >
                {t("unitLabel")}
              </th>
              {series.columns.map((column, index) => (
                <th
                  key={`${column.code}-${index}`}
                  scope="col"
                  className="min-w-[10rem] border-b border-line px-4 py-3"
                >
                  <span className="block font-display text-sm font-bold text-content">
                    {column.label}
                  </span>
                  <span className="block text-xs font-normal text-content-subtle">
                    {column.code}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {series.specGroups.map((group) => (
              <Fragment key={group.key}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={columnCount + 2}
                    className="sticky left-0 border-y border-line bg-surface-sunken px-4 py-2.5 text-left font-display text-xs font-semibold uppercase tracking-wider text-brand-400"
                  >
                    {specs(`groups.${group.key}`)}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr
                    key={`${group.key}-${row.key}`}
                    className="border-b border-line/60 bg-surface odd:bg-surface-elevated/40"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-inherit px-4 py-3 text-left align-middle font-normal text-content-muted"
                    >
                      {specs(`rows.${row.key}`)}
                    </th>
                    <td className="px-3 py-3 text-xs text-content-subtle">
                      {row.unit ?? "—"}
                    </td>
                    {row.cells.map((cell, index) => (
                      <td
                        key={`${row.key}-${index}`}
                        colSpan={Math.min(cell.span ?? 1, columnCount)}
                        className="px-4 py-3 text-content"
                      >
                        {renderValue(cell.value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
