
export interface DifficultyProfile {


  /*
    動作難度範圍

    對應 Movement.difficulty
    1 - 5
  */
  movementDifficulty:number;



  /*
    建議 BPM
  */
  bpm:number;



  /*
    方向數量

    2 / 4 / 8
  */
  directionCount:number;



  /*
    節奏複雜度

    1:
    2 Beat

    2:
    1 Beat

    3:
    1/2 Beat+
  */
  rhythmLevel:number;



  /*
    Freeze 複雜度

    1:
    beat

    2:
    random

    3:
    long / musical
  */
  freezeLevel:number;


}







export function getDifficultyProfile(
skill:number
):DifficultyProfile {



const safeSkill =
Math.max(
0,
Math.min(
100,
skill
)
);





if(
safeSkill <= 20
){


return {


movementDifficulty:1,


bpm:70,


directionCount:2,


rhythmLevel:1,


freezeLevel:1,


};


}








if(
safeSkill <= 50
){


return {


movementDifficulty:2,


bpm:80,


directionCount:4,


rhythmLevel:2,


freezeLevel:1,


};


}








if(
safeSkill <= 80
){


return {


movementDifficulty:3,


bpm:90,


directionCount:6,


rhythmLevel:2,


freezeLevel:2,


};


}







return {


movementDifficulty:4,


bpm:100,


directionCount:8,


rhythmLevel:3,


freezeLevel:3,


};



}