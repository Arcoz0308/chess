import { valideNumericPosition } from "../utils/valide"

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
  for (let row = 1; row <= 8; row++) {
    const calculatedRow = Math.ceil(position / 8) + (rowBase * row);
    if (calculatedRow > 8 || calculatedRow < 1) {
      break;
    }

    for (let colown = 1; colown <= 8; colown++) {
      const initialColown = position % 8 === 0 ? 8 : position % 8;
      const calculatedColown = initialColown + (colownBase * colown);

      positions.push((calculatedRow * 8) + calculatedColown);
    }
  }
  return positions;
}
