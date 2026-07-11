"use client";

import { useEffect, useState } from "react";

import {
  historyStorage,
} from "@/lib/storage/history";

import type {
  AbilityType
} from "@/types/ability";

interface HistoryImprovement {

  ability: AbilityType;

  amount:number;

}


interface TrainingHistoryItem {

  id:string;

  name:string;

  direction:string;

  rhythm:string;

  bpm:number;

  duration:number;

  goal:AbilityType;

  completedAt:string;

  improvements:HistoryImprovement[];

}

export function useHistory() {


  const [
  history,
  setHistory
] = useState<TrainingHistoryItem[]>([]);




  function refresh() {

    setHistory(
      historyStorage.load()
    );

  }





  useEffect(() => {


    refresh();



    function handleComplete() {

      refresh();

    }



    window.addEventListener(
      "training-completed",
      handleComplete
    );



    return () => {

      window.removeEventListener(
        "training-completed",
        handleComplete
      );

    };


  }, []);






  const clear = () => {


    historyStorage.clear();


    setHistory([]);


  };





  return {

    history,

    refresh,

    clear,

  };

}






export function useLatestHistory(
  limit = 5
) {


  const {
    history
  } = useHistory();



  return {

    history:
      history.slice(
        0,
        limit
      ),

  };

}