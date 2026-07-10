import type {
 SkillProfile
} from "@/types/ability";


import {
 defaultSkillProfile
} from "@/data/defaultSkill";


const KEY =
"poplab_skill";



export const skillStorage={



load():
SkillProfile {


if(
typeof window==="undefined"
){

return defaultSkillProfile;

}



const data =
localStorage.getItem(KEY);



if(!data){

return defaultSkillProfile;

}



return JSON.parse(data);


},




save(
profile:SkillProfile
){


localStorage.setItem(
KEY,
JSON.stringify(profile)
);


},



clear(){


localStorage.removeItem(KEY);


}



};