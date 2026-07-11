"use client";


import {
 useState
} from "react";

import type {
 Training
} from "@/types/training";


import {
 createTrainingFeedback,
 saveTrainingFeedback
} from "@/engine/evaluation/evaluationService";



export type Feeling =
"easy"
|
"normal"
|
"hard";



export function useTrainingFeedback(
training?:Training,
duration:number=0
){


const [
 feeling,
 setFeeling
]=useState<Feeling>(
"normal"
);



const [
 accuracy,
 setAccuracy
]=useState(
100
);



const [
 visible,
 setVisible
]=useState(
false
);



function open(){

setVisible(true);

}



function close(){

setVisible(false);

}

function submit(){

if(!training){
return null;
}


const feedback =
createTrainingFeedback({

training,

duration,

feeling,

accuracy,

completed:true

});


saveTrainingFeedback(
feedback
);


close();


return feedback;

}


return {


feeling,

setFeeling,


accuracy,

setAccuracy,


visible,


open,


close,

submit


};


}