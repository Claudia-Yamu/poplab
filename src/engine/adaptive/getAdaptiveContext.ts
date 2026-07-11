import {
  analyzeFeedback
} from "./feedbackAnalyzer";


export interface AdaptiveContext {


  difficultyAdjust:
    -1
    |0
    |1;


  bpmAdjust:number;


}



export function getAdaptiveContext()
:AdaptiveContext {


return analyzeFeedback();


}