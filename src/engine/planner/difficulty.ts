export function calculateDifficulty(
skill:number
):number {


if(skill<=20){
return 1;
}


if(skill<=40){
return 2;
}


if(skill<=60){
return 3;
}


if(skill<=80){
return 4;
}


return 5;

}





export function difficultyRange(
skill:number
){


const level =
calculateDifficulty(skill);



return {


min:
Math.max(
1,
level-1
),


max:
Math.min(
5,
level+1
)


};


}