import type { Food, GameState, GameConfig } from "../../types";
import { getOccupiedPositions, getSafeRandomPosition } from "./grid";

export function spawnFood(state: GameState, config: GameConfig): Food {
  const occupied = getOccupiedPositions(state);
  const position = getSafeRandomPosition(config.gridWidth, config.gridHeight, occupied);
  if (!position) {
    return { position: { x: 0, y: 0 }, spawnTime: performance.now() };
  }
  return { position, spawnTime: performance.now() };
}

export function createInitialFood(config: GameConfig, snakePositions: import("../../types").Position[]): Food {
  const occupied = [...snakePositions];
  const position = getSafeRandomPosition(config.gridWidth, config.gridHeight, occupied);
  if (!position) {
    return { position: { x: 0, y: 0 }, spawnTime: performance.now() };
  }
  return { position, spawnTime: performance.now() };
}
