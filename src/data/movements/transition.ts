import type {
  Movement
} from "@/types/movement";


export const transitionMovements:Movement[]=[


{
id:"walk-out",

name:"Walk Out",

category:"Transition",

description:
"Directional transition with weight shift.",


weight:4,


difficulty:2,


bodyParts:[

"full-body",

"hip"

],



abilities:[

{
ability:"Direction",
importance:5
},


{
ability:"Weight",
importance:4
},


{
ability:"Connection",
importance:3
}

],



goals:[

"movement transition",

"direction change",

"weight control"

],



drills:[

"slow walk out",

"direction walk",

"beat walk"

],



constraints:{


maxBpm:100,


recommendedDuration:12


}


},








{
id:"twist-o-flex",

name:"Twist-O-Flex",

category:"Transition",

description:
"Body twist illusion and flexibility control.",


weight:3,


difficulty:3,


bodyParts:[

"full-body",

"shoulder",

"hip"

],



abilities:[

{
ability:"Connection",
importance:5
},


{
ability:"Weight",
importance:4
},


{
ability:"Musicality",
importance:3
}

],



goals:[

"body illusion",

"transition smoothness"

],



drills:[

"slow twist",

"twist freeze"

],



constraints:{


maxBpm:90,


recommendedDuration:15


}


},







{
id:"slide-transition",

name:"Slide Transition",

category:"Transition",

description:
"Smooth sliding movement between positions.",


weight:3,


difficulty:3,


bodyParts:[

"full-body",

"leg"

],



abilities:[

{
ability:"Groove",
importance:5
},


{
ability:"Weight",
importance:4
},


{
ability:"Connection",
importance:4
}

],



goals:[

"flow",

"gliding",

"transition"

],



drills:[

"slow slide",

"slide direction change"

],



constraints:{


maxBpm:100,


recommendedDuration:12


}


}


];