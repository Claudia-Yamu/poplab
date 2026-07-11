import type {
  AbilityType
} from "@/types/ability";


import {
  skillStorage
} from "@/lib/storage/skill";



const abilities:AbilityType[] = [

"Timing",

"Direction",

"Weight",

"HitControl",

"Freeze",

"Groove",

"Connection",

"Musicality"

];





export function selectSecondaryGoal(
 primary:AbilityType
):AbilityType {



const skill =
skillStorage.load();




const candidates =
abilities.filter(
 ability =>
 ability !== primary
);





const scores =
candidates.map(
ability=>({


ability,


score:
100 - skill[ability]



})
);






scores.sort(
(a,b)=>
b.score-a.score
);





return scores[0].ability;


}