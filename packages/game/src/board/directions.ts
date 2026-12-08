import { valideNumericPosition } from "../utils/valide";

export type Directions = [number[], number[], number[], number[]];

export function getDiagonals(position: number): Directions {
  valideNumericPosition(position);

  return [
    getDirection(position, 1, 1),
    getDirection(position, 1, -1),
    getDirection(position, -1, -1),
    getDirection(position, -1, 1),
  ];
}

export function getHorizontalsAndVerticals(position: number): Directions {
  valideNumericPosition(position);

  return [
    getDirection(position, 1, 0),
    getDirection(position, -1, 0),
    getDirection(position, 0, 1),
    getDirection(position, 0, -1),
  ];
}

/**
 *
 * @param position
 * @param rowBase base for calculate requested direction
 * @param colownBase
 */
export function getDirection(position: number, rowBase: number, colownBase: number): number[] {
  valideNumericPosition(position);

  const positions: number[] = [];

  const baseRow = Math.ceil(position / 8);
  const baseColown = position % 8 === 0
    ? 8
    : position % 8;

  for (let i = 1; i <= 8; i++) {
    const calculatedRow = baseRow + (i * rowBase);
    if (calculatedRow > 8 || calculatedRow < 1) {
      break;
    }
    const calculatedColown = baseColown + (i * colownBase);
    if (calculatedColown > 8 || calculatedColown < 1) {
      break;
    }
    positions.push((calculatedRow * 8) - 8 + calculatedColown);
  }
  return positions;
}
