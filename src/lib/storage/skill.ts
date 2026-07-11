import type {
 SkillProfile
} from "@/types/ability";


import {
 defaultSkillProfile
} from "@/data/defaultSkill";



const KEY =
"poplab_skill";





function cloneDefault()
:SkillProfile {


return {

Timing:
defaultSkillProfile.Timing,


Direction:
defaultSkillProfile.Direction,


Weight:
defaultSkillProfile.Weight,


HitControl:
defaultSkillProfile.HitControl,


Freeze:
defaultSkillProfile.Freeze,


Groove:
defaultSkillProfile.Groove,


Connection:
defaultSkillProfile.Connection,


Musicality:
defaultSkillProfile.Musicality,


};


}







export const skillStorage={





load()
:SkillProfile {



if(
typeof window==="undefined"
){

return cloneDefault();

}






try{


const data =
localStorage.getItem(KEY);



if(!data){

return cloneDefault();

}



return {

...cloneDefault(),

...JSON.parse(data)

};



}catch{


return cloneDefault();


}



},







save(
profile:SkillProfile
){


if(
typeof window==="undefined"
){

return;

}


localStorage.setItem(
KEY,
JSON.stringify(profile)
);


},






clear(){


if(
typeof window==="undefined"
){

return;

}



localStorage.removeItem(KEY);


}



};