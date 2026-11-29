export type ValidRow = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";
export type ValidColumn = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";

export type ValidStringPosition = `${ValidRow}${ValidColumn}`;

export function stringPositionToNumeric(position: ValidStringPosition): number {
  const rows: ValidRow[] = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const row = position[0] as ValidRow;
  const colown = parseInt(position[1], 10);
  const rowNumber = rows.findIndex((k) => k === row);
  if (rowNumber === -1) {
    throw new Error("Invalid Row");
  }
  return (rowNumber * 8) + colown;
}
