import {
  historyStorage
} from "@/lib/storage/history";


import type {
  Training
} from "@/types/training";


import type {
  AbilityType
} from "@/types/ability";



import type {
 SkillImprovement
} from "@/types/skill";



interface RecordInput {

  training: Training;

  duration:number;

  goal:AbilityType;

  improvements:SkillImprovement[];

}




export function recordTraining(
{

training,

duration,

goal,

improvements

}:RecordInput
){



historyStorage.append({



id:
crypto.randomUUID(),



date:
new Date()
.toISOString(),



movement:
training.movement,



name:
training.name,



direction:
training.parameters.directions.join(" "),



rhythm:
training.parameters.rhythm,



bpm:
training.parameters.bpm,



goal,



duration,



completedAt:
new Date()
.toISOString(),



improvements



});



}