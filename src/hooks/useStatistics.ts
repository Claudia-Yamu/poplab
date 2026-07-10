"use client";

import {
  useEffect,
  useState,
} from "react";


import {
  historyStorage,
} from "@/lib/storage/history";


import {
  streakStorage,
} from "@/lib/storage/streak";



export interface Statistics {

  totalSessions:number;

  thisWeek:number;

  averageBpm:number;

  streak:number;

}





export function useStatistics() {


  const [
    stats,
    setStats
  ] = useState<Statistics>({

    totalSessions:0,

    thisWeek:0,

    averageBpm:0,

    streak:0,

  });







  function calculate() {


    const history =
      historyStorage.load();



    const streak =
      streakStorage.load();




    const now =
      new Date();



    const weekStart =
      new Date(now);



    weekStart.setHours(
      0,
      0,
      0,
      0
    );



    const day =
      weekStart.getDay();



    const diff =
      day === 0
        ? 6
        : day - 1;



    weekStart.setDate(
      weekStart.getDate() - diff
    );





    const thisWeek =
      history.filter(
        (item:any)=>{

          if(
            !item.completedAt
          ){
            return false;
          }


          return (
            new Date(
              item.completedAt
            )
            >= weekStart
          );

        }
      ).length;





    const averageBpm =
      history.length === 0
        ? 0
        :
        Math.round(

          history.reduce(

            (
              sum:number,
              item:any
            ) =>

              sum +
              (
                item.bpm || 0
              ),

            0

          )

          /
          history.length

        );






    setStats({

      totalSessions:
        history.length,

      thisWeek,

      averageBpm,

      streak,

    });


  }







  useEffect(() => {


    calculate();




    window.addEventListener(

      "training-completed",

      calculate

    );





    return () => {


      window.removeEventListener(

        "training-completed",

        calculate

      );


    };



  }, []);






  return stats;


}