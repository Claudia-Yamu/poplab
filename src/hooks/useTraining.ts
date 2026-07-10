"use client";

import { useEffect, useState } from "react";

import {
  trainingStorage,
} from "@/lib/storage/training";

import {
  generateTraining,
} from "@/engine/generateTraining";

import {
  recordTraining,
} from "@/engine/history/recorder";

import {
  settingsStorage,
} from "@/lib/storage/settings";

import {
  streakStorage,
} from "@/lib/storage/streak";

import type {
 AbilityType
} from "@/types/ability";


import {
 improveSkill
} from "@/engine/skill/updateSkill";


type TrainingStatus =
  | "idle"
  | "countdown"
  | "training"
  | "paused"
  | "completed";



export function useTraining() {


  const [
    training,
    setTraining
  ] = useState<any>(null);



  const [
    status,
    setStatus
  ] = useState<TrainingStatus>(
    "idle"
  );



  const [
    duration,
    setDuration
  ] = useState(0);





  useEffect(() => {


    const stored =
      trainingStorage.load();



    if (
      stored &&
      trainingStorage.isToday()
    ) {


      setTraining(
        stored.training
      );


      if (
        stored.completed
      ) {

        setStatus(
          "completed"
        );

      }


      return;

    }



    createTraining();


  }, []);






  function createTraining() {


    const settings =
      settingsStorage.load();



    const next =
      generateTraining();



    next.parameters.bpm =
  settings.defaultBpm;



    trainingStorage.save(
      next
    );



    setTraining(
      next
    );


    setDuration(
      0
    );


    setStatus(
      "idle"
    );

  }







  function regenerate() {


    if (
      status !== "idle"
    ) {
      return;
    }



    createTraining();

  }







  function startTraining() {


    if (
      status !== "idle"
    ) {
      return;
    }



    const settings =
      settingsStorage.load();




    if (
      settings.countdown
    ) {


      setStatus(
        "countdown"
      );


    } else {


      setStatus(
        "training"
      );


    }


  }







  function countdownFinished() {


    setStatus(
      "training"
    );

  }







  function pauseTraining() {


    if (
      status !== "training"
    ) {
      return;
    }



    setStatus(
      "paused"
    );

  }







  function resumeTraining() {


    if (
      status !== "paused"
    ) {
      return;
    }



    setStatus(
      "training"
    );

  }









  function completeTraining(
duration = 0
) {

  console.log(
  "complete clicked",
  duration,
  training
);

if(
!training
){
return;
}



const goal =
training.primaryAbility 
||
"Timing";



recordTraining({

  training,

  duration,

  goal: goal as AbilityType

});



improveSkill([

goal as AbilityType

]);



trainingStorage.complete();



const nextStreak =
streakStorage.load()+1;



streakStorage.set(
nextStreak
);



setStatus(
"completed"
);



window.dispatchEvent(
new Event(
"training-completed"
)
);



}







  const practiceMode =
    status === "countdown" ||
    status === "training" ||
    status === "paused";







  return {


    training,


    status,


    duration,

    setDuration,


    practiceMode,



    regenerate,


    startTraining,


    countdownFinished,


    pauseTraining,


    resumeTraining,


    completeTraining,


  };


}

