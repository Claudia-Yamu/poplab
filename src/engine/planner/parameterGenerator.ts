import type {
  AbilityType
} from "@/types/ability";


import type {
  ExerciseParameters,
  DirectionSymbol
} from "@/types/exercise";




const directions:DirectionSymbol[]=[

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
):DirectionSymbol[]{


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






export function generateParameters(

primaryAbility:AbilityType,

secondaryAbility:AbilityType,

level:number

):ExerciseParameters {


const baseParameters =
generatePrimaryParameters(
primaryAbility,
level
);


const withSecondary =
applySecondaryAbility(
baseParameters,
secondaryAbility,
level
);


return ensureDirections(
withSecondary,
level
);


}

function ensureDirections(
parameters:ExerciseParameters,
level:number
):ExerciseParameters {


if(
parameters.directions &&
parameters.directions.length>0
){
return parameters;
}



return {

...parameters,

directions:
randomDirections(
directionCount(level)
)

};


}



function directionCount(
level:number
){

if(level>=50){

return 8;

}


if(level>=20){

return 6;

}


return 4;

}









function generatePrimaryParameters(

ability:AbilityType,

level:number

):ExerciseParameters {



const bpm =
level<=20
?
70
:
level<=50
?
80
:
90;





switch(ability){



case "Direction":

return {


directions:
randomDirections(
directionCount(level)
),


rhythm:
"1 Beat",


bpm


};





case "Timing":

return {


rhythm:
level>50
?
"1/2 Beat"
:
"2 Beat",


bpm


};






case "HitControl":

return {


weight:
"heavy",


rhythm:
"1 Beat",


bpm


};







case "Weight":

return {

weight:
level>50
?
"medium"
:
"light",

height:
"middle",

bpm

};






case "Freeze":

return {


freeze:
level>50
?
"random"
:
"beat",

bpm


};







case "Groove":

return {


rhythm:
"Shuffle",


bpm


};








case "Connection":

return {


directions:
randomDirections(
directionCount(level)
),


rhythm:
"1 Beat",


bpm


};








case "Musicality":

return {


rhythm:
"Random",


bpm


};






default:

return {


rhythm:
"1 Beat",


bpm


};


}



}









function applySecondaryAbility(

parameters:ExerciseParameters,

secondaryAbility:AbilityType,

level:number

):ExerciseParameters {



switch(secondaryAbility){



case "Timing":

return {


...parameters,


rhythm:
parameters.rhythm
??
"1 Beat",


bpm:
Math.max(
parameters.bpm ?? 70,
80
)


};






case "Weight":

return {


...parameters,


weight:
level>=50
?
"medium"
:
"light"


};







case "Freeze":

return {


...parameters,


freeze:
"beat"


};







default:

return parameters;



}



}

