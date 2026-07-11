import type {
  Training
} from "@/types/training";


import type {
  TrainingFeedback
} from "@/types/evaluation";


import {
  evaluationStorage
} from "@/lib/storage/evaluation";



interface CreateFeedbackInput {


training:Training;


duration:number;


feeling:
"easy"
|
"normal"
|
"hard";



accuracy:number;


completed:boolean;


}




export function createTrainingFeedback(
{
training,
duration,
feeling,
accuracy,
completed
}:CreateFeedbackInput
):TrainingFeedback {



const affectedAbilities = [

{
ability:
training.primaryAbility,

amount:
completed ? 2 : 0

}

];




if(
training.secondaryAbility
){

affectedAbilities.push({

ability:
training.secondaryAbility,

amount:
completed ? 2 : 0

});

}



return {


trainingId:
training.id,



completed,



difficulty:
training.level,



feeling,



accuracy,



notes:"",



affectedAbilities,



createdAt:
new Date()
.toISOString()


};


}





export function saveTrainingFeedback(
feedback:TrainingFeedback
){

evaluationStorage.append(
feedback
);

}

