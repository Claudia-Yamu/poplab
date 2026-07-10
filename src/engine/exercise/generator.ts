import type {
  Exercise,
  DirectionSymbol,
  RhythmType
} from "@/types/exercise";

import type {
  AbilityType
} from "@/types/ability";
import {
  movements
} from "@/data/movements";

import {
  generateParameters
} from "@/engine/planner/parameterGenerator";


import {
  getSkill
} from "@/engine/skill/getSkill";


function randomItem<T>(
  array:T[]
):T {

  return array[
    Math.floor(
      Math.random()*array.length
    )
  ];

}


export function generateExercise(
  primaryAbility:AbilityType
):Exercise {



  /*
    根据能力筛选动作
  */


  const candidates =
    movements.filter(
      movement =>
        movement.abilities.some(
          item =>
            item.ability === primaryAbility
        )
    );



  const movement =
    randomItem(
      candidates.length
      ?
      candidates
      :
      movements
    );

    const level =
    getSkill(
      primaryAbility
    );


    const parameters =
    generateParameters(
      primaryAbility,
      level
    );




  return {


    id:
      crypto.randomUUID(),



    name:
      movement.name,



    movement,



    primaryAbility,



    level,



    parameters,



    duration:
      12,



    coachTip:
      generateCoachTip(
        primaryAbility
      )


  };


}





function generateCoachTip(
 ability:AbilityType
){


const tips={


Direction:
"Keep your weight stable while exploring each direction.",


Timing:
"Stay relaxed and let your body lock with the beat.",


Weight:
"Move your center of gravity clearly between positions.",


HitControl:
"Focus on clean contraction and release.",


Freeze:
"Control the stop before adding speed.",


Groove:
"Keep the body alive even during pauses.",


Connection:
"Maintain smooth transitions between movements.",


Musicality:
"Listen before reacting."

};



return tips[ability];


}