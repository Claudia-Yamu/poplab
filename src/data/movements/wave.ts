import type {
 Movement
} from "@/types/movement";



export const waveMovements:Movement[]=[



{
id:"wave-basic",

name:"Wave Basic",

category:"Wave",

description:
"Basic hand wave connection.",


weight:4,


difficulty:2,


bodyParts:[

"hand",

"arm"

],



abilities:[

{
ability:"Connection",
importance:5
},

{
ability:"Direction",
importance:3
},

{
ability:"Musicality",
importance:3
}

],



goals:[

"wave pathway",

"smooth connection"

],



drills:[

"finger wave",

"arm wave",

"slow wave"

],



constraints:{


maxBpm:110,


recommendedDuration:12


}


},







{
id:"body-wave",

name:"Body Wave",

category:"Wave",

description:
"Full body wave movement.",


weight:4,


difficulty:3,


bodyParts:[

"full-body",

"chest",

"hip"

],



abilities:[

{
ability:"Connection",
importance:5
},


{
ability:"Musicality",
importance:5
},


{
ability:"Groove",
importance:3
}

],



goals:[

"body control",

"flow",

"musical expression"

],



drills:[

"slow body wave",

"beat body wave",

"direction body wave"

],



constraints:{


maxBpm:100,


recommendedDuration:15


}


}


];