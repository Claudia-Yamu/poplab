import type {
  AbilityType,
} from "./ability";

import type {
  Movement,
} from "./movement";



export type RhythmType =
  | "2 Beat"
  | "1 Beat"
  | "1/2 Beat"
  | "1/4 Beat"
  | "Shuffle"
  | "Triplet"
  | "Random";



export type DirectionSymbol =
  | "↑"
  | "↓"
  | "←"
  | "→"
  | "↖"
  | "↗"
  | "↙"
  | "↘";



export interface ExerciseParameters {


  directions?: DirectionSymbol[];


  rhythm?: RhythmType;


  bpm?: number;


  rounds?: number;


  bodyParts?: string[];


  weight?: 
    | "light"
    | "medium"
    | "heavy";


  height?:
    | "high"
    | "middle"
    | "low";


  freeze?:
    | "beat"
    | "random"
    | "long";


}



export interface Exercise {


  id: string;


  name: string;


  movement: Movement;


  primaryAbility: AbilityType;


  secondaryAbility?: AbilityType;



  level: number;



  parameters: ExerciseParameters;



  duration: number;



  coachTip: string;

}