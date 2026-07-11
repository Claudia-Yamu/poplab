import {
 movements
} from "@/data/movements";


import type {
 AbilityType
} from "@/types/ability";


import {
 calculateMovementScore
} from "./trainingScore";


import {
 difficultyRange
} from "./difficulty";





interface SelectMovementInput {


primaryAbility:
AbilityType;


secondaryAbility:
AbilityType;


skill:
number;


recent?:string[];


difficultyAdjust?:
-1
|0
|1;


}




export function selectMovement(
{
primaryAbility,
secondaryAbility,
skill,
recent=[],
difficultyAdjust=0

}:SelectMovementInput
){



const baseRange =
difficultyRange(
skill
);


const range = {

min:
Math.max(
1,
baseRange.min + difficultyAdjust
),


max:
Math.min(
5,
baseRange.max + difficultyAdjust
)

};





const candidates =
movements.filter(
movement=>{


const primaryMatch =
movement.abilities.some(
item =>
item.ability === primaryAbility
);


const secondaryMatch =
movement.abilities.some(
item =>
item.ability === secondaryAbility
);



const difficultyMatch =
movement.difficulty>=range.min
&&
movement.difficulty<=range.max;



return (
primaryMatch &&
secondaryMatch &&
difficultyMatch
);



}

);






const pool =
candidates.length
?
candidates
:
movements;






const ranked =
pool.map(
movement=>({

movement,

score:
calculateMovementScore({

movement,

ability: primaryAbility,

skill,

recent

})

})
)
.sort(
(a,b)=>
b.score-a.score
);






/*
保留随机性

取前三名随机
*/


const top =
ranked.slice(
0,
Math.min(
3,
ranked.length
)
);





return (
top[
Math.floor(
Math.random()*top.length
)
]
.movement
);



}