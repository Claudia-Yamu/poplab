"use client";

import {
  useEffect,
  useState,
} from "react";


import {
  streakStorage,
} from "@/lib/storage/streak";




export function useStreak() {


  const [
    streak,
    setStreak
  ] = useState(0);






  function refresh(){

    setStreak(
      streakStorage.load()
    );

  }






  useEffect(()=>{


    refresh();



    window.addEventListener(

      "training-completed",

      refresh

    );




    return()=>{


      window.removeEventListener(

        "training-completed",

        refresh

      );


    };


  },[]);








  const increase = ()=>{


    const next =
      streakStorage.load()+1;


    streakStorage.set(
      next
    );


    setStreak(
      next
    );


  };





  return {

    streak,

    increase,

  };

}