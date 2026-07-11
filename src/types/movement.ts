import type {
  AbilityType
} from "./ability";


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
  | "leg"
  | "full-body";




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



  /*
    动作基础权重

    用于 generator
    选择概率
  */
  weight:number;



  /*
    难度等级

    1-5
  */
  difficulty:number;



  goals:string[];



  drills:string[];



  bodyParts:BodyPart[];



  abilities:MovementAbility[];



  constraints:MovementConstraint;



}