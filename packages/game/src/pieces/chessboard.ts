
import { wp, bp } from "./pieces";

// 8 time
type eight = [number, number, number, number, number, number, number, number];

export const initialChessplate: eight[] = [
  /*8*/[bp("ROOK"), bp("KNIGHT"), bp("BISHOP"), bp("QUEEN"), bp("KING"), bp("BISHOP"), bp("KNIGHT"), bp("ROOK")],
  /*7*/[bp("PAWN"), bp("PAWN"), bp("PAWN"), bp("PAWN"), bp("PAWN"), bp("PAWN"), bp("PAWN"), bp("PAWN")],
  /*6*/[0, 0, 0, 0, 0, 0, 0, 0],
  /*5*/[0, 0, 0, 0, 0, 0, 0, 0],
  /*4*/[0, 0, 0, 0, 0, 0, 0, 0],
  /*3*/[0, 0, 0, 0, 0, 0, 0, 0],
  /*2*/[wp("PAWN"), wp("PAWN"), wp("PAWN"), wp("PAWN"), wp("PAWN"), wp("PAWN"), wp("PAWN"), wp("PAWN")],
  /*1*/[wp("ROOK"), wp("KNIGHT"), wp("BISHOP"), wp("QUEEN"), wp("KING"), wp("BISHOP"), wp("KNIGHT"), wp("ROOK")]
];
