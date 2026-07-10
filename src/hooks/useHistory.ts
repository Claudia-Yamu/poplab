"use client";

import { useEffect, useState } from "react";

import {
  historyStorage,
} from "@/lib/storage/history";



export function useHistory() {


  const [
    history,
    setHistory
  ] = useState<any[]>([]);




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