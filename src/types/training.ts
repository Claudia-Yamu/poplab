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



  parameters:TrainingParameters;



  coachTip:string;



  createdAt?:string;


}