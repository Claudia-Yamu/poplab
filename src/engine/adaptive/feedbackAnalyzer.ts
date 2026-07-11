import {
  evaluationStorage
} from "@/lib/storage/evaluation";


export interface AdaptiveSignal {


  difficultyAdjust:
    -1
    |0
    |1;


  bpmAdjust:number;


}




export function analyzeFeedback()
:AdaptiveSignal {


const feedbacks =
evaluationStorage.load();



if(
feedbacks.length===0
){

return {

difficultyAdjust:0,

bpmAdjust:0

};

}





const recent =
feedbacks.slice(
0,
5
);





let hardCount = 0;

let easyCount = 0;

let averageAccuracy = 0;



recent.forEach(
item=>{


if(
item.feeling==="hard"
){

hardCount++;

}


if(
item.feeling==="easy"
){

easyCount++;

}


averageAccuracy +=
item.accuracy;


}
);



averageAccuracy =
averageAccuracy /
recent.length;






/*
太難
*/

if(
hardCount >=3
||
averageAccuracy <60
){

return {

difficultyAdjust:-1,

bpmAdjust:-10

};

}






/*
太簡單
*/

if(
easyCount >=3
&&
averageAccuracy >90
){

return {

difficultyAdjust:1,

bpmAdjust:5

};

}






return {

difficultyAdjust:0,

bpmAdjust:0

};


}