import type {
  AbilityType
} from "@/types/ability";

import type {
  ExerciseParameters,
  DirectionSymbol
} from "@/types/exercise";


const directions:DirectionSymbol[] = [

"↑",
"↗",
"→",
"↘",
"↓",
"↙",
"←",
"↖"

];




function randomDirections(
count:number
):DirectionSymbol[] {


 return [
   ...directions
 ]
 .sort(
   ()=>Math.random()-0.5
 )
 .slice(
   0,
   count
 );

}





function generateTiming(
level:number
):ExerciseParameters {


 if(level<=1){

  return {

    rhythm:"2 Beat",

    bpm:70

  };

 }


 if(level===2){

  return {

    rhythm:"1 Beat",

    bpm:80

  };

 }


 return {

   rhythm:"1/2 Beat",

   bpm:90

 };

}





function generateDirection(
level:number
):ExerciseParameters {

 if(level<=0){

  return {

    directions:[
      "→",
      "←"
    ]

  };

 }


 if(level===1){

  return {

   directions:
    randomDirections(4)

  };

 }


 return {

  directions:
   randomDirections(8)

 };

}


function generateCommonParameters(
level:number
):ExerciseParameters {

return {

directions:
 randomDirections(
   level >=2 ? 8 : 4
 ),

rhythm:
 level<=1
 ?"2 Beat"
 :"1 Beat",

bpm:
 level<=1
 ?70
 :80

};

}




export function generateParameters(

ability:AbilityType,

level:number

):ExerciseParameters {



 switch(ability){



 case "Timing":

return {

...generateTiming(level),

directions:
randomDirections(4)

};




 case "Direction":

  return {

    ...generateDirection(level)

  };





 case "Weight":

  return {

    weight:
      level < 2
      ?
      "light"
      :
      "medium",


    height:
      "middle"

  };





 case "HitControl":

  return {

    weight:
      "heavy"

  };





 case "Freeze":

  return {

    freeze:
      level < 2
      ?
      "beat"
      :
      "random"

  };





 default:

  return {

    rhythm:"1 Beat",

    bpm:80

  };


 }



}