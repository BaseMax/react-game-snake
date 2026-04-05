import type { Food, Position, GameState, GameConfig } from "../../types";
import { getOccupiedPositions, getSafeRandomPosition } from "./grid";

const FALLBACK_POSITION: Position = { x: 0, y: 0 };

function createFood(gridWidth: number, gridHeight: number, occupied: Position[]): Food {
  const position = getSafeRandomPosition(gridWidth, gridHeight, occupied) ?? FALLBACK_POSITION;
  return { position, spawnTime: performance.now() };
}

export function spawnFood(state: GameState, config: GameConfig): Food {
  return createFood(config.gridWidth, config.gridHeight, getOccupiedPositions(state));
}

export function createInitialFood(config: GameConfig, snakePositions: Position[]): Food {
  return createFood(config.gridWidth, config.gridHeight, snakePositions);
}
