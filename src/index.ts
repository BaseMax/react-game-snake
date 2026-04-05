export { SnakeGame } from "./components";
export { GameBoard, GameHUD, GameOverlay, DPad, MuteButton } from "./components";
export { useGameController, useGameLoop, useInput, useHighScore, useTouchControls } from "./game";
export { createGameConfig, DEFAULT_CONFIG } from "./config";
export { Direction, GameStatus, Difficulty, PowerUpType } from "./types";
export type { GameState, GameConfig, Position, Food, PowerUp, ActivePowerUp, Obstacle, SnakeGameProps } from "./types";
