export type MovementCategory =
  | "Foundation"
  | "Animation"
  | "Wave"
  | "Transition";



export type BodyPart =
  | "hand"
  | "arm"
  | "shoulder"
  | "chest"
  | "head"
  | "hip"
  | "full-body";



export type AbilityType =
  | "Timing"
  | "Direction"
  | "Weight"
  | "HitControl"
  | "Freeze"
  | "Groove"
  | "Connection"
  | "Musicality";



export interface MovementAbility {


  ability: AbilityType;


  importance:
    | 1
    | 2
    | 3
    | 4
    | 5;


}



export interface MovementConstraint {


  maxBpm?: number;


  minBpm?: number;


  suitableRhythms?:
    string[];


  suitableDirections?:
    string[];


  recommendedDuration?:
    number;


}



export interface Movement {


  id:string;


  name:string;


  category:MovementCategory;



  description:string;



  weight:number;



  difficulty:number;



  goals:string[];



  drills:string[];



  bodyParts:BodyPart[];



  abilities:MovementAbility[];



  constraints:MovementConstraint;



}