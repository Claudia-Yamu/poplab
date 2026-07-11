"use client";


import type {
 Feeling
} from "@/hooks/useTrainingFeedback";



interface Props {


visible:boolean;


feeling:Feeling;


accuracy:number;


setFeeling:
(value:Feeling)=>void;


setAccuracy:
(value:number)=>void;


onSubmit:()=>void;


onCancel:()=>void;


}



export default function FeedbackPanel({

visible,

feeling,

accuracy,

setFeeling,

setAccuracy,

onSubmit,

onCancel

}:Props){



if(!visible){

return null;

}



return (

<div
className="
fixed
inset-0
flex
items-center
justify-center
bg-black/40
"
>



<div
className="
bg-white
rounded-xl
p-6
space-y-4
w-80
"
>



<h2
className="
text-lg
font-bold
"
>
Training Feedback
</h2>




<div>


<p>
Difficulty
</p>



<div
className="
flex
gap-2
"
>


{(
[
"easy",
"normal",
"hard"
] as Feeling[]
)
.map(
item=>(


<button

key={item}

onClick={()=>
setFeeling(item)
}

className={
feeling===item
?
"font-bold"
:
""
}

>

{item}

</button>


))

}


</div>


</div>






<div>


<p>
Accuracy
</p>



<input

type="range"

min="0"

max="100"

value={accuracy}

onChange={
e=>
setAccuracy(
Number(
e.target.value
)
)
}


/>


<p>
{accuracy}%
</p>



</div>





<div
className="
flex
justify-end
gap-3
"
>


<button
onClick={onCancel}
>
Cancel
</button>



<button
onClick={onSubmit}
>
Submit
</button>



</div>



</div>



</div>


);


}