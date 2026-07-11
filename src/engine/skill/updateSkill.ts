import type {
 AbilityType,
 SkillProfile
} from "@/types/ability";


import {
 skillStorage
} from "@/lib/storage/skill";


import type {
 SkillImprovement
} from "@/types/skill";




export function applySkillImprovement(
improvements:SkillImprovement[]
){



const profile =
skillStorage.load();




improvements.forEach(
item=>{


const ability =
item.ability;



profile[ability] +=
item.amount;



if(
profile[ability] > 100
){

profile[ability] = 100;

}


}
);




skillStorage.save(
profile
);



}





export function improveSkill(
abilities:AbilityType[]
){



const improvements =
abilities.map(
ability=>({


ability,


amount:2


})
);



applySkillImprovement(
improvements
);



}






export function getWeakestAbility()
:AbilityType{



const profile =
skillStorage.load();




return (
Object.entries(profile)
.sort(
(a,b)=>
a[1]-b[1]
)[0][0]
) as AbilityType;



}