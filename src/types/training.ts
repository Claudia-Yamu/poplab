import type {
  Movement
} from "./movement";


import type {
  AbilityType
} from "./ability";





export interface TrainingParameters {


  directions:string[];


  rhythm:string;


  bpm:number;


  duration:number;


}







export interface Training {


  id:string;



  name:string;



  movement:Movement;



  primaryAbility:AbilityType;



  secondaryAbility?:AbilityType;



  /*
    当前训练等级

    来自 skill profile
  */
  level:number;



  parameters:TrainingParameters;



  coachTip:string;



  createdAt?:string;



}