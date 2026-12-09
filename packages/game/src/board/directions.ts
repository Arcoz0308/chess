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

export function getKnightMoves(position: number): number[] {
  valideNumericPosition(position);

  const positions: number[] = [
    getSingleMovement(position, 1, 2),
    getSingleMovement(position, 2, 1),
    getSingleMovement(position, -1, 2),
    getSingleMovement(position, -2, 1),
    getSingleMovement(position, -1, -2),
    getSingleMovement(position, -2, -1),
    getSingleMovement(position, 1, -2),
    getSingleMovement(position, 2, -1),
  ].filter(pos => pos !== null);

  return positions;
}

export function getSingleMovement(position: number, rowBase: number, colownBase: number): number | null {
  valideNumericPosition(position);
  const baseRow = Math.ceil(position / 8);
  const baseColown = position % 8 === 0
    ? 8
    : position % 8;

  const calculatedRow = baseRow + rowBase;
  if (calculatedRow < 1 || calculatedRow > 8) {
    return null;
  }

  const calculatedColown = baseColown + colownBase;
  if (calculatedColown < 1 || calculatedColown > 8) {
    return null;
  }

  return (calculatedRow * 8) - 8 + calculatedColown;
}
