import type {
 Movement
} from "@/types/movement";


import type {
 AbilityType
} from "@/types/ability";




export function scoreMovement(

movement:Movement,

primary:AbilityType,

secondary:AbilityType

):number {



let score = 0;





movement.abilities.forEach(
item=>{



if(
item.ability === primary
){

score +=
item.importance * 10;

}




if(
item.ability === secondary
){

score +=
item.importance * 5;

}



});






score +=
movement.weight;






return score;


}