import type {
  Movement
} from "@/types/movement";



export const foundationMovements:Movement[] = [



{
id:"hit",

name:"Hit",

category:"Foundation",

description:
"Basic popping contraction control.",


weight:5,


difficulty:1,


bodyParts:[
"full-body"
],



abilities:[

{
ability:"HitControl",
importance:5
},

{
ability:"Timing",
importance:4
},

{
ability:"Freeze",
importance:3
}

],



goals:[

"muscle contraction",

"timing accuracy",

"body control"

],



drills:[

"single hit",

"double hit",

"hit with beat"

],



constraints:{


maxBpm:120,


suitableRhythms:[

"2 Beat",

"1 Beat"

],


recommendedDuration:10


}


},







{
id:"chest-pop",

name:"Chest Pop",

category:"Foundation",

description:
"Chest contraction and release control.",


weight:4,


difficulty:1,


bodyParts:[

"chest",

"full-body"

],



abilities:[

{
ability:"HitControl",
importance:5
},


{
ability:"Timing",
importance:4
},


{
ability:"Freeze",
importance:3
}

],



goals:[

"chest isolation",

"power control",

"clean hits"

],



drills:[

"slow chest pop",

"beat chest pop",

"chest pop freeze"

],



constraints:{


maxBpm:120,


suitableRhythms:[

"1 Beat",

"2 Beat"

],


recommendedDuration:10


}


},







{
id:"arm-pop",

name:"Arm Pop",

category:"Foundation",

description:
"Arm contraction control and isolation.",


weight:4,


difficulty:1,


bodyParts:[

"arm",

"shoulder"

],



abilities:[

{
ability:"HitControl",
importance:5
},


{
ability:"Connection",
importance:3
},


{
ability:"Timing",
importance:3
}

],



goals:[

"arm isolation",

"precision",

"upper body control"

],



drills:[

"single arm pop",

"alternating arm pop",

"arm pop combo"

],



constraints:{


maxBpm:110,


suitableRhythms:[

"1 Beat",

"2 Beat"

],


recommendedDuration:10


}


},








{
id:"neck-pop",

name:"Neck Pop",

category:"Foundation",

description:
"Neck isolation and sharp stop control.",


weight:3,


difficulty:1,


bodyParts:[

"head",

"shoulder"

],



abilities:[

{
ability:"HitControl",
importance:4
},


{
ability:"Freeze",
importance:5
}

],



goals:[

"neck control",

"freeze accuracy"

],



drills:[

"slow neck pop",

"neck stop"

],



constraints:{


maxBpm:100,


recommendedDuration:8


}


},







{
id:"fresno",

name:"Fresno",

category:"Foundation",


description:
"Weight transfer and directional control foundation.",


weight:5,


difficulty:2,



bodyParts:[

"full-body",

"hip",

"shoulder"

],



abilities:[

{
ability:"Direction",
importance:5
},


{
ability:"Weight",
importance:5
},


{
ability:"Groove",
importance:3
},


{
ability:"Connection",
importance:2
}

],



goals:[

"weight shift",

"direction control",

"body coordination"

],



drills:[

"left right transfer",

"direction change",

"slow fresno"

],



constraints:{


maxBpm:100,


suitableRhythms:[

"2 Beat",

"1 Beat"

],


recommendedDuration:12


}


},








{
id:"old-man",

name:"Old Man",

category:"Foundation",


description:
"Walking illusion with weight control.",


weight:4,


difficulty:2,



bodyParts:[

"full-body",

"hip"

],



abilities:[

{
ability:"Weight",
importance:5
},


{
ability:"Groove",
importance:4
},


{
ability:"Connection",
importance:3
}

],



goals:[

"weight transfer",

"groove",

"control"

],



drills:[

"slow old man",

"old man walk",

"old man direction change"

],



constraints:{


maxBpm:100,


recommendedDuration:12


}


}

];