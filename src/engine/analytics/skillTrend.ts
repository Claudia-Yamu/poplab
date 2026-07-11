import type {
 AbilityType
} from "@/types/ability";


import {
 historyStorage
} from "@/lib/storage/history";



export type SkillTrend =
Record<
AbilityType,
number
>;




export function calculateSkillTrend(
limit = 20
):SkillTrend {


const result:SkillTrend = {


Timing:0,

Direction:0,

Weight:0,

HitControl:0,

Freeze:0,

Groove:0,

Connection:0,

Musicality:0


};




const history =
historyStorage.load()
.slice(
0,
limit
);




history.forEach(
record=>{


record.improvements
?.forEach(
item=>{


result[item.ability]
+=
item.amount;


}
);


}
);



return result;


}