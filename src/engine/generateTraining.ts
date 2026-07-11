import {
  generateAdaptiveTraining
} from "@/engine/planner/adaptiveGenerator";


import type {
  Training
} from "@/types/training";




export function generateTraining()
:Training {



const exercise =
generateAdaptiveTraining();





return {


id:
exercise.id,



name:
exercise.name,



movement:
exercise.movement,



primaryAbility:
exercise.primaryAbility,



secondaryAbility:
exercise.secondaryAbility,



level:
exercise.level,



parameters:{


directions:
exercise.parameters.directions
??
[],


rhythm:
exercise.parameters.rhythm
??
"1 Beat",


bpm:
exercise.parameters.bpm
??
80,


duration:
exercise.duration


},




coachTip:
exercise.coachTip,



createdAt:
new Date()
.toISOString()



};


}