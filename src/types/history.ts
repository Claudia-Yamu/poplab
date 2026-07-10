import type {
  Movement
} from "./movement";

import type {
  AbilityType
} from "./ability";


export interface HistoryRecord {


  id:string;


  date:string;


  movement:Movement;



  goal:AbilityType;



  completedAt:string;



  duration:number;

  name:string;

  direction:string;

  rhythm:string;

  bpm:number;


  improvement:{

    ability:AbilityType;

    amount:number;

  };


}


export type History =
HistoryRecord[];