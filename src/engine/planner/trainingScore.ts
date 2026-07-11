import type {
 Movement
} from "@/types/movement";


import type {
 AbilityType
} from "@/types/ability";


import {
 calculateDifficulty
} from "./difficulty";

interface ScoreInput {


movement:Movement;


ability:AbilityType;


skill:number;


recent:string[];


}







export function calculateMovementScore(
{

movement,

ability,

skill,

recent

}:ScoreInput
):number {



let score = 0;



/*
能力匹配
*/


const abilityMatch =
movement.abilities.find(
item =>
item.ability===ability
);



if(abilityMatch){

score +=
abilityMatch.importance * 20;

}






/*
难度匹配

越接近越高
*/



const targetDifficulty =
calculateDifficulty(skill);


const difficultyGap =
Math.abs(
movement.difficulty -
targetDifficulty
);



score +=
20 -
difficultyGap*5;







/*
动作基础权重
*/


score +=
movement.weight;







/*
最近训练惩罚
*/


if(
recent.includes(
movement.id
)
){

score -=30;

}






return score;


}