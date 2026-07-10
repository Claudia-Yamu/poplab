"use client";

import {
  useEffect,
  useRef,
} from "react";


interface MetronomeProps {

  bpm:number;

  running:boolean;

}



export default function Metronome({

  bpm,

  running,

}:MetronomeProps){


  const contextRef =
    useRef<AudioContext | null>(null);



  const timerRef =
    useRef<number | null>(null);





  useEffect(()=>{


    if(!running){


      if(timerRef.current){

        window.clearInterval(
          timerRef.current
        );

        timerRef.current=null;

      }


      return;

    }





    if(!contextRef.current){


      contextRef.current =
        new AudioContext();


    }




    const ctx =
      contextRef.current;




    function click(){



      if(
        ctx.state==="suspended"
      ){

        ctx.resume();

      }




      const osc =
        ctx.createOscillator();



      const gain =
        ctx.createGain();



      osc.type =
        "sine";



      osc.frequency.value =
        900;




      gain.gain.setValueAtTime(
        0.15,
        ctx.currentTime
      );



      gain.gain.exponentialRampToValueAtTime(

        0.001,

        ctx.currentTime + 0.05

      );




      osc.connect(
        gain
      );


      gain.connect(
        ctx.destination
      );



      osc.start();


      osc.stop(
        ctx.currentTime + 0.05
      );


    }





    click();




    timerRef.current =
      window.setInterval(

        click,

        60000 / bpm

      );






    return ()=>{


      if(timerRef.current){


        window.clearInterval(
          timerRef.current
        );


        timerRef.current=null;


      }


    };



  },[
    running,
    bpm
  ]);







  return (

    <div className="
      mt-4
      rounded-xl
      bg-slate-100
      p-4
    ">


      <p className="
        text-sm
        text-slate-500
      ">
        Tempo
      </p>



      <p className="
        mt-1
        text-xl
        font-semibold
      ">

        {bpm} BPM

      </p>



      <p className="
        mt-2
        text-sm
        text-green-600
      ">

        {
          running
          ?
          "● Playing"
          :
          "Stopped"
        }

      </p>


    </div>

  );


}