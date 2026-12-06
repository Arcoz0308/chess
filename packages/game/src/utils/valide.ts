export function valideNumericPosition(position: number, errorMessage?: string) {
  if (position < 1 || position > 64) {
    throw new Error(errorMessage ?? "Position of piece must be between 1 and 64");
  }
  if (position !== Math.round(position)) {
    throw new Error(errorMessage ?? "Position of piece rounded value");
  }
}
