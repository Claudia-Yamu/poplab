"use client";


import {
  useEffect,
  useState,
} from "react";


import {
  historyStorage,
} from "@/lib/storage/history";


import type {
  HistoryRecord,
} from "@/types/history";



export function useTrainingHistory(
  limit = 10
) {


  const [
    history,
    setHistory,
  ] = useState<HistoryRecord[]>([]);



  const refresh = () => {

    const all =
      historyStorage.load();


    setHistory(
      all.slice(0, limit)
    );

  };



  useEffect(() => {


    refresh();



    const handler = () => {
      refresh();
    };


    window.addEventListener(
      "training-completed",
      handler
    );


    return () => {

      window.removeEventListener(
        "training-completed",
        handler
      );

    };


  }, [limit]);



  return {

    history,

    refresh,

  };

}