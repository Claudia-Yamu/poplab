import type { Training } from "@/types/training";


interface ResolveInput {

  defaultBpm:number;

  trainingBpm?:number;

  adjustment:number;

  maxBpm?:number;

}



export function resolveBpm({

defaultBpm,

trainingBpm,

adjustment,

maxBpm=140

}:ResolveInput){



const base =
defaultBpm
||
trainingBpm
||
80;



return Math.max(

40,

Math.min(

maxBpm,

base + adjustment

)

);


}