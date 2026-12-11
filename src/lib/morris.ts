export type Player = "W" | "B";
export type Cell = Player | null;

export interface MorrisState {
  board: Cell[];
  turn: Player;
  toPlace: { W: number; B: number };
  pendingCapture: boolean;
  winner: Player | null;
  lastMoveLabel: string;
}

export interface MorrisMove {
  type: "place" | "move" | "capture";
  from?: number;
  to: number;
}

// 24 intersections: outer (0..7), middle (8..15), inner (16..23)
export const NODE_COORDS: { x: number; y: number; label: string }[] = [
  // Outer ring
  { x: 10, y: 10, label: "A7" },
  { x: 50, y: 10, label: "D7" },
  { x: 90, y: 10, label: "G7" },
  { x: 90, y: 50, label: "G4" },
  { x: 90, y: 90, label: "G1" },
  { x: 50, y: 90, label: "D1" },
  { x: 10, y: 90, label: "A1" },
  { x: 10, y: 50, label: "A4" },
  // Middle ring
  { x: 23, y: 23, label: "B6" },
  { x: 50, y: 23, label: "D6" },
  { x: 77, y: 23, label: "F6" },
  { x: 77, y: 50, label: "F4" },
  { x: 77, y: 77, label: "F2" },
  { x: 50, y: 77, label: "D2" },
  { x: 23, y: 77, label: "B2" },
  { x: 23, y: 50, label: "B4" },
  // Inner ring
  { x: 36, y: 36, label: "C5" },
  { x: 50, y: 36, label: "D5" },
  { x: 64, y: 36, label: "E5" },
  { x: 64, y: 50, label: "E4" },
  { x: 64, y: 64, label: "E3" },
  { x: 50, y: 64, label: "D3" },
  { x: 36, y: 64, label: "C3" },
  { x: 36, y: 50, label: "C4" },
];

export const ADJACENCY: number[][] = [
  [1, 7], // 0
  [0, 2, 9], // 1
  [1, 3], // 2
  [2, 4, 11], // 3
  [3, 5], // 4
  [4, 6, 13], // 5
  [5, 7], // 6
  [6, 0, 15], // 7
  [9, 15], // 8
  [8, 10, 1, 17], // 9
  [9, 11], // 10
  [10, 12, 3, 19], // 11
  [11, 13], // 12
  [12, 14, 5, 21], // 13
  [13, 15], // 14
  [14, 8, 7, 23], // 15
  [17, 23], // 16
  [16, 18, 9], // 17
  [17, 19], // 18
  [18, 20, 11], // 19
  [19, 21], // 20
  [20, 22, 13], // 21
  [21, 23], // 22
  [22, 16, 15], // 23
];

export const MILLS: [number, number, number][] = [
  [0, 1, 2],
  [2, 3, 4],
  [4, 5, 6],
  [6, 7, 0],
  [8, 9, 10],
  [10, 11, 12],
  [12, 13, 14],
  [14, 15, 8],
  [16, 17, 18],
  [18, 19, 20],
  [20, 21, 22],
  [22, 23, 16],
  [1, 9, 17],
  [3, 11, 19],
  [5, 13, 21],
  [7, 15, 23],
];

export function createInitialMorrisState(): MorrisState {
  return {
    board: Array<Cell>(24).fill(null),
    turn: "W",
    toPlace: { W: 9, B: 9 },
    pendingCapture: false,
    winner: null,
    lastMoveLabel: "Your turn — place your first stone.",
  };
}

export function countPieces(board: Cell[], player: Player): number {
  let count = 0;
  for (let i = 0; i < 24; i++) {
    if (board[i] === player) count++;
  }
  return count;
}

export function isPartOfMill(
  board: Cell[],
  idx: number,
  player: Player
): boolean {
  for (const [a, b, c] of MILLS) {
    if (
      (a === idx || b === idx || c === idx) &&
      board[a] === player &&
      board[b] === player &&
      board[c] === player
    ) {
      return true;
    }
  }
  return false;
}

export function getCaptureTargets(board: Cell[], opponent: Player): number[] {
  const nonMill: number[] = [];
  const allOpp: number[] = [];
  for (let i = 0; i < 24; i++) {
    if (board[i] === opponent) {
      allOpp.push(i);
      if (!isPartOfMill(board, i, opponent)) {
        nonMill.push(i);
      }
    }
  }
  return nonMill.length > 0 ? nonMill : allOpp;
}

export function getLegalMoves(state: MorrisState): MorrisMove[] {
  if (state.winner) return [];
  const player = state.turn;
  const opp: Player = player === "W" ? "B" : "W";

  if (state.pendingCapture) {
    return getCaptureTargets(state.board, opp).map((to) => ({
      type: "capture",
      to,
    }));
  }

  if (state.toPlace[player] > 0) {
    const moves: MorrisMove[] = [];
    for (let i = 0; i < 24; i++) {
      if (state.board[i] === null) {
        moves.push({ type: "place", to: i });
      }
    }
    return moves;
  }

  const onBoard = countPieces(state.board, player);
  const canFly = onBoard === 3;
  const moves: MorrisMove[] = [];

  for (let from = 0; from < 24; from++) {
    if (state.board[from] !== player) continue;
    if (canFly) {
      for (let to = 0; to < 24; to++) {
        if (state.board[to] === null) {
          moves.push({ type: "move", from, to });
        }
      }
    } else {
      for (const to of ADJACENCY[from]) {
        if (state.board[to] === null) {
          moves.push({ type: "move", from, to });
        }
      }
    }
  }

  return moves;
}

export function applyMorrisMove(
  state: MorrisState,
  move: MorrisMove
): MorrisState {
  const player = state.turn;
  const opp: Player = player === "W" ? "B" : "W";
  const nextBoard = state.board.slice();
  const nextToPlace = { ...state.toPlace };

  if (move.type === "capture") {
    nextBoard[move.to] = null;
    const oppCount = countPieces(nextBoard, opp);
    let winner: Player | null = null;
    if (nextToPlace[opp] === 0 && oppCount < 3) {
      winner = player;
    }

    const nextState: MorrisState = {
      board: nextBoard,
      turn: opp,
      toPlace: nextToPlace,
      pendingCapture: false,
      winner,
      lastMoveLabel: `${player === "W" ? "You" : "AI"} captured ${NODE_COORDS[move.to].label}.`,
    };

    if (!winner && getLegalMoves(nextState).length === 0) {
      nextState.winner = player;
    }
    return nextState;
  }

  if (move.type === "place") {
    nextBoard[move.to] = player;
    nextToPlace[player] -= 1;
  } else if (move.type === "move" && typeof move.from === "number") {
    nextBoard[move.from] = null;
    nextBoard[move.to] = player;
  }

  const formedMill = isPartOfMill(nextBoard, move.to, player);
  if (formedMill && getCaptureTargets(nextBoard, opp).length > 0) {
    return {
      board: nextBoard,
      turn: player,
      toPlace: nextToPlace,
      pendingCapture: true,
      winner: null,
      lastMoveLabel: `${player === "W" ? "Mill formed! Remove an AI stone." : "AI formed a mill."}`,
    };
  }

  const nextState: MorrisState = {
    board: nextBoard,
    turn: opp,
    toPlace: nextToPlace,
    pendingCapture: false,
    winner: null,
    lastMoveLabel:
      move.type === "place"
        ? `${player === "W" ? "You" : "AI"} placed at ${NODE_COORDS[move.to].label}.`
        : `${player === "W" ? "You" : "AI"} moved to ${NODE_COORDS[move.to].label}.`,
  };

  if (getLegalMoves(nextState).length === 0) {
    nextState.winner = player;
  }

  return nextState;
}

function evaluateBoard(state: MorrisState): number {
  if (state.winner === "B") return 10000;
  if (state.winner === "W") return -10000;

  const aiCount = countPieces(state.board, "B") + state.toPlace.B;
  const huCount = countPieces(state.board, "W") + state.toPlace.W;

  let aiMills = 0;
  let huMills = 0;
  let aiTwo = 0;
  let huTwo = 0;

  for (const [a, b, c] of MILLS) {
    const line = [state.board[a], state.board[b], state.board[c]];
    const bN = line.filter((x) => x === "B").length;
    const wN = line.filter((x) => x === "W").length;
    const eN = line.filter((x) => x === null).length;
    if (bN === 3) aiMills++;
    else if (wN === 3) huMills++;
    else if (bN === 2 && eN === 1) aiTwo++;
    else if (wN === 2 && eN === 1) huTwo++;
  }

  return (
    (aiCount - huCount) * 120 +
    (aiMills - huMills) * 65 +
    (aiTwo - huTwo) * 20
  );
}

function minimax(
  state: MorrisState,
  depth: number,
  alpha: number,
  beta: number
): { score: number; move: MorrisMove | null } {
  if (depth === 0 || state.winner !== null) {
    return { score: evaluateBoard(state), move: null };
  }

  const moves = getLegalMoves(state);
  if (moves.length === 0) {
    return {
      score: state.turn === "B" ? -9000 : 9000,
      move: null,
    };
  }

  const maximizing = state.turn === "B";
  let bestMove = moves[0];
  let bestScore = maximizing ? -Infinity : Infinity;

  // Keep branching fast and deterministic for instant UX
  const ordered = moves.slice(0, 28);

  for (const move of ordered) {
    const next = applyMorrisMove(state, move);
    const { score } = minimax(next, depth - 1, alpha, beta);

    if (maximizing) {
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
      alpha = Math.max(alpha, bestScore);
      if (beta <= alpha) break;
    } else {
      if (score < bestScore) {
        bestScore = score;
        bestMove = move;
      }
      beta = Math.min(beta, bestScore);
      if (beta <= alpha) break;
    }
  }

  return { score: bestScore, move: bestMove };
}

export function chooseBestAiMove(state: MorrisState): MorrisMove | null {
  const depth = state.toPlace.B > 0 ? 3 : 3;
  const { move } = minimax(state, depth, -Infinity, Infinity);
  return move;
}
