"use client";

import { useEffect, useState } from "react";

import {
  trainingStorage,
} from "@/lib/storage/training";

import {
  generateTraining,
} from "@/engine/generateTraining";


import {
  settingsStorage,
} from "@/lib/storage/settings";

import {
  streakStorage,
} from "@/lib/storage/streak";


import {
  applySkillImprovement
} from "@/engine/skill/updateSkill"; 



import {
createTrainingFeedback,
saveTrainingFeedback
}
from "@/engine/evaluation/evaluationService";

import {
  getAdaptiveContext
} from "@/engine/adaptive/getAdaptiveContext";

import {
  resolveBpm
} from "@/engine/adaptive/resolveBpm";

import {
  recordTraining,
} from "@/engine/history/recorder";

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

      setDuration(
      stored.duration ?? 0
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



    const adaptive =
    getAdaptiveContext();



    next.parameters.bpm =
    resolveBpm({

    defaultBpm:
    settings.defaultBpm,

    trainingBpm:
    next.parameters.bpm,

    adjustment:
    adaptive.bpmAdjust

    });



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
  duration = 0,
  feeling:
  "easy"
  |
  "normal"
  |
  "hard" = "normal",
  accuracy = 100
  ) {


if(
!training
){
return;
}





const feedback =
createTrainingFeedback({

training,

duration,

feeling,

accuracy,

completed:true

});


applySkillImprovement(
feedback.affectedAbilities
);

recordTraining({

training,

duration,

goal:
training.primaryAbility,

improvements:
feedback.affectedAbilities

});





trainingStorage.complete(
duration
);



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

