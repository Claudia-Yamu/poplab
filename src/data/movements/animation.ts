import type {
  Movement
} from "@/types/movement";


export const animationMovements:Movement[]=[


{
id:"tutting-basic",

name:"Tutting Basic",

category:"Animation",

description:
"Basic geometric arm angles and positions.",


weight:4,


difficulty:2,


bodyParts:[

"hand",

"arm",

"shoulder"

],



abilities:[

{
ability:"Direction",
importance:5
},


{
ability:"Connection",
importance:4
},


{
ability:"Musicality",
importance:3
}

],



goals:[

"angle control",

"shape precision",

"visual clarity"

],



drills:[

"box tutting",

"finger angle",

"slow tutting"

],



constraints:{


maxBpm:100,


recommendedDuration:12


}


},






{
id:"robot-basic",

name:"Robot Basic",

category:"Animation",

description:
"Mechanical popping movement with stops.",


weight:4,


difficulty:2,


bodyParts:[

"full-body",

"arm"

],



abilities:[

{
ability:"Timing",
importance:5
},


{
ability:"Freeze",
importance:5
},


{
ability:"HitControl",
importance:4
}

],



goals:[

"mechanical control",

"sharp stops",

"robot texture"

],



drills:[

"robot walk",

"robot hit",

"robot isolation"

],



constraints:{


maxBpm:110,


recommendedDuration:12


}


},






{
id:"dime-stop",

name:"Dime Stop",

category:"Animation",

description:
"Sudden stop and freeze control.",


weight:3,


difficulty:3,


bodyParts:[

"full-body"

],



abilities:[

{
ability:"Freeze",
importance:5
},


{
ability:"Musicality",
importance:4
}

],



goals:[

"freeze accuracy",

"musical accents"

],



drills:[

"random freeze",

"beat stop"

],



constraints:{


maxBpm:120,


recommendedDuration:10


}


}


];