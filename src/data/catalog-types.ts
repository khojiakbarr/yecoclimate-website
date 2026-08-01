/**
 * Types for the product catalogue.
 *
 * Spec values are transcribed verbatim from the manufacturer's PDF catalogues and
 * are language-neutral (numbers, model codes, units of measure). Only the row and
 * group *labels* are translated, via keys resolved under the `specs` namespace.
 */

/** One table cell; `span` merges it across several model columns. */
export type SpecCell = {
  value: string;
  span?: number;
};

export type SpecRow = {
  /** Translation key under `specs.rows`. */
  key: string;
  /** Unit symbol, shown as-is (kW, dB(A), mm …). */
  unit?: string;
  cells: SpecCell[];
};

export type SpecGroup = {
  /** Translation key under `specs.groups`. */
  key: string;
  rows: SpecRow[];
};

/** A column of a spec table — one physical model. */
export type SeriesColumn = {
  /** Marketing capacity label, e.g. "12 kW" or "210 L". */
  label: string;
  /** Manufacturer model code, e.g. GSHVTH-12AA1. */
  code: string;
};

export type ProductSeries = {
  id: string;
  /** Translation key under `catalog.series`. */
  nameKey: string;
  /** Path to the cut-out product render in /public. */
  image: string;
  columns: SeriesColumn[];
  specGroups: SpecGroup[];
};

export type CategoryHighlight = {
  /** Translation key under `catalog.categories.<slug>.highlights`. */
  key: string;
  /** Icon name resolved by the SpecIcon component. */
  icon: "leaf" | "bolt" | "sound" | "temperature" | "shield" | "droplet";
};

export type CatalogCategory = {
  slug: string;
  /** Card and hero image for this category. */
  image: string;
  /** Downloadable source catalogue in /public. */
  pdf: string;
  highlights: CategoryHighlight[];
  series: ProductSeries[];
};

/** Builds a row whose single value spans every model column. */
export function uniformRow(key: string, value: string, unit?: string): SpecRow {
  return { key, unit, cells: [{ value, span: Number.MAX_SAFE_INTEGER }] };
}

/** Builds a row with one value per model column. */
export function perModelRow(
  key: string,
  values: string[],
  unit?: string,
): SpecRow {
  return { key, unit, cells: values.map((value) => ({ value })) };
}

/**
 * Total number of columns a spec table needs.
 *
 * Cells created by {@link uniformRow} intentionally over-declare their span, so
 * the column count comes from the series definition rather than the rows.
 */
export function columnCount(series: ProductSeries): number {
  return series.columns.length;
}
