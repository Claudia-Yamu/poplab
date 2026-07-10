import type {
 Movement
} from "@/types/movement";



export const movements:Movement[]=[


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


}



];