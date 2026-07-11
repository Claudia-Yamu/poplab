const KEY = "poplab_evaluation";

import type {
  TrainingFeedback
} from "@/types/evaluation";


export const evaluationStorage = {


load():TrainingFeedback[]{

if(
typeof window==="undefined"
){
return [];
}


try{

return JSON.parse(
localStorage.getItem(KEY) || "[]"
);


}catch{

return [];

}

},




append(
feedback:TrainingFeedback
){

if(
typeof window==="undefined"
){
return;
}


const current =
evaluationStorage.load();


localStorage.setItem(
KEY,
JSON.stringify(
[
feedback,
...current
].slice(0,100)
)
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