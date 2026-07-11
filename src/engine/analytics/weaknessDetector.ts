import type {
  AbilityType
} from "@/types/ability";


import {
  skillStorage
} from "@/lib/storage/skill";


import {
  calculateSkillTrend
} from "./skillTrend";




const abilities:AbilityType[]=[

"Timing",

"Direction",

"Weight",

"HitControl",

"Freeze",

"Groove",

"Connection",

"Musicality"

];





export interface WeaknessResult {


ability:AbilityType;


skill:number;


trend:number;


score:number;


}




export function detectWeakness()
:WeaknessResult {


const skills =
skillStorage.load();



const trends =
calculateSkillTrend();





const result =
abilities.map(
ability=>{


const skill =
skills[ability];


const trend =
trends[ability];



/*
分數越高代表越需要補強

低能力 +
低提升速度
*/
const score =
(100 - skill)
+
(20 - Math.min(trend,20));



return {


ability,


skill,


trend,


score


};


}

);



result.sort(
(a,b)=>
b.score-a.score
);



return result[0];


}