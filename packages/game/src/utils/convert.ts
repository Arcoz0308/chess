import { InvalidValueError } from "./error";
import { valideNumericPosition } from "./valide";

export type ValidRow = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";
export type ValidColumn = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";

export type ValidStringPosition = `${ValidRow}${ValidColumn}`;

const rows: ValidRow[] = ["A", "B", "C", "D", "E", "F", "G", "H"];
const coluwns: ValidColumn[] = ["1", "2", "3", "4", "5", "6", "7", "8"];

export function stringPositionToNumeric(position: ValidStringPosition): number {
  const row = position[0] as ValidRow;
  const colown = parseInt(position[1], 10);
  const rowNumber = rows.findIndex(k => k === row);
  if (rowNumber === -1) {
    throw new InvalidValueError("Invalid Row");
  }
  if (Number.isNaN(colown) || colown < 1 || colown > 8) {
    throw new InvalidValueError("Invalid Colown");
  }
  return (rowNumber * 8) + colown;
}

export function numericPositionToString(position: number): ValidStringPosition {
  valideNumericPosition(position);

  const row = Math.ceil(position / 8);
  const colown = position % 8 === 0
    ? 8
    : position % 8;
  const stringRow = rows[row - 1];
  const stringColown = coluwns[colown - 1];
  return `${stringRow}${stringColown}`;
}
