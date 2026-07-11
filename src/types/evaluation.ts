import type {
  AbilityType
} from "./ability";



export interface TrainingFeedback {



  trainingId:string;



  completed:boolean;



  difficulty:number;



  feeling:
    | "easy"
    | "normal"
    | "hard";



  accuracy:number;



  notes?:string;



  affectedAbilities:{


    ability:AbilityType;


    amount:number;


  }[];



  createdAt:string;



}