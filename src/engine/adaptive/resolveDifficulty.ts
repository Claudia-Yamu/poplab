import {
  calculateDifficulty
} from "@/engine/planner/difficulty";


import type {
 AdaptiveContext
} from "./getAdaptiveContext";



export function resolveDifficulty(
skill:number,
adaptive:AdaptiveContext
){

const base =
calculateDifficulty(skill);


return Math.max(
1,
Math.min(
5,
base + adaptive.difficultyAdjust
)
);

}