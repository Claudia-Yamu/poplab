import type {
  AbilityType
} from "@/types/ability";


import {
  skillStorage
} from "@/lib/storage/skill";


import {
  historyStorage
} from "@/lib/storage/history";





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








export function selectTrainingGoal()
:AbilityType {



const skill =
skillStorage.load();



const history =
historyStorage.load();




const recentGoals =
history
.slice(
0,
5
)
.map(
item =>
item.goal
);






const scores =
abilities.map(
ability=>{



let score =
100 - skill[ability];





/*
最近訓練懲罰
*/

if(
recentGoals.includes(
ability
)
){

score -=20;

}







/*
隨機變化

避免永遠同一能力
*/

score +=
Math.random()*10;






return {

ability,

score

};



});







scores.sort(
(a,b)=>
b.score-a.score
);





return scores[0]
.ability;


}