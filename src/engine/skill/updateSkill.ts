import type {
 AbilityType,
 SkillProfile
} from "@/types/ability";


import {
 skillStorage
} from "@/lib/storage/skill";



export function improveSkill(
abilities:AbilityType[]
){


const profile =
skillStorage.load();



abilities.forEach(
ability=>{


profile[ability]+=2;


if(
profile[ability]>100
){

profile[ability]=100;

}


}
);



skillStorage.save(
profile
);


}




export function getWeakestAbility()
:AbilityType{


const profile =
skillStorage.load();



return (
Object.entries(profile)
.sort(
(a,b)=>a[1]-b[1]
)[0][0]
) as AbilityType;



}