import type { Movement } from "@/types/movement";

const history: Movement[] = [];

const MAX_HISTORY = 5;

export function addGeneratorHistory(move: Movement) {
  history.unshift(move);

  if (history.length > MAX_HISTORY) {
    history.pop();
  }
}

export function getGeneratorHistory() {
  return history;
}

export function clearGeneratorHistory() {
  history.length = 0;
}