"use client";

import {
  useEffect,
  useState,
} from "react";


interface TrainingTimerProps {

  running:boolean;

  onTick?:(seconds:number)=>void;

}



export default function TrainingTimer({

  running,

  onTick,

}:TrainingTimerProps){


  const [
    seconds,
    setSeconds
  ] = useState(0);





  useEffect(()=>{


    if(!running){

      return;

    }



    const timer =
      window.setInterval(()=>{


        setSeconds(prev=>{


          const next =
            prev + 1;


          return next;

        });


      },1000);



    return ()=>{

      clearInterval(timer);

    };


  },[
    running
  ]);





  useEffect(()=>{


    onTick?.(
      seconds
    );


  },[
    seconds,
    onTick
  ]);






  const minutes =
    Math.floor(seconds/60)
    .toString()
    .padStart(2,"0");



  const remain =
    (seconds%60)
    .toString()
    .padStart(2,"0");





  return (

    <div
      className="
      rounded-xl
      bg-slate-100
      p-6
      text-center
      "
    >

      <p
        className="
        text-sm
        text-slate-500
        "
      >
        Practice Time
      </p>



      <div
        className="
        mt-2
        text-5xl
        font-bold
        "
      >

        {minutes}:{remain}

      </div>



      <p
        className="
        mt-3
        text-sm
        text-slate-500
        "
      >

        {
          running
          ?
          "Training"
          :
          "Paused"
        }

      </p>


    </div>

  );

}