import type {
  Training
} from "@/types/training";


import type {
  AbilityType
} from "@/types/ability";

import type {
 SkillImprovement
} from "@/types/skill";





interface EvaluationInput {


  training:Training;


  duration:number;


  completed:boolean;


}












function calculateBaseAmount(
duration:number
){



if(duration>=20){

return 4;

}



if(duration>=15){

return 3;

}



return 2;


}









function calculateDifficultyBonus(
difficulty:number
){



if(difficulty>=4){

return 2;

}



if(difficulty>=3){

return 1;

}



return 0;


}









export function evaluateTraining(
{
training,
duration,
completed
}:EvaluationInput
):SkillImprovement[] {



if(!completed){

return [];

}




const result:SkillImprovement[]=[];




const base =
calculateBaseAmount(
duration
);




const bonus =
calculateDifficultyBonus(
training.movement.difficulty
);







const primaryAmount =
Math.min(
5,
base + bonus
);






result.push({


ability:
training.primaryAbility,


amount:
primaryAmount


});







if(
training.secondaryAbility
){



result.push({


ability:
training.secondaryAbility,


amount:
1


});


}







return result;


}