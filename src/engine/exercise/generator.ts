import type {
  Exercise
} from "@/types/exercise";


import type {
  AbilityType
} from "@/types/ability";


import {
  generateParameters
} from "@/engine/planner/parameterGenerator";

import {
  selectSecondaryGoal
} from "@/engine/planner/selectSecondaryGoal";

import {
  selectMovement
} from "@/engine/planner/movementSelector";


import {
  getSkill
} from "@/engine/skill/getSkill";



import {
  historyStorage
} from "@/lib/storage/history";

import {
  getAdaptiveContext
} from "@/engine/adaptive/getAdaptiveContext";


function generateCoachTip(
ability:AbilityType
){


const tips = {


Direction:
"Control your center before changing direction.",


Timing:
"Stay relaxed and hit exactly with the beat.",


Weight:
"Move your center of gravity clearly.",


HitControl:
"Clean contraction and clean release.",


Freeze:
"Own the stop before adding speed.",


Groove:
"Keep movement alive between hits.",


Connection:
"Make every transition intentional.",


Musicality:
"Listen first, then react."


};



return tips[ability];


}





export function generateExercise(
primaryAbility:AbilityType
):Exercise {



const level =
getSkill(
primaryAbility
);


const secondaryAbility =
selectSecondaryGoal(
primaryAbility
);


const history =
historyStorage.load();



const recent =
history
.slice(
0,
5
)
.map(
item =>
item.movement.id
);






const adaptive =
getAdaptiveContext();



const movement =
selectMovement({

primaryAbility,


secondaryAbility,


skill: level,


recent,


difficultyAdjust:
adaptive.difficultyAdjust


});



const parameters =
generateParameters(
primaryAbility,
secondaryAbility,
level
);





return {


id:
crypto.randomUUID(),



name:
movement.name,



movement,



primaryAbility,



secondaryAbility,



level,



parameters,



duration:
movement.constraints.recommendedDuration
??
12,



coachTip:
generateCoachTip(
primaryAbility
)



};


}