const KEY = "poplab_training";


export interface StoredTraining {

  date:string;

  completed:boolean;

  training:any;

  duration:number;

}




function todayString() {

  return new Date()
    .toISOString()
    .slice(0, 10);

}




export const trainingStorage = {


  load(): StoredTraining | null {


    if (
      typeof window === "undefined"
    ) {

      return null;

    }




    try {


      const raw =
        localStorage.getItem(KEY);



      if (!raw) {

        return null;

      }



      const data =
        JSON.parse(raw);



      /*
        兼容旧版本数据

        旧数据可能：
        {
          training:{}
        }

        没有 completed/date
      */


      return {

        date:
          data.date ??
          todayString(),


        completed:
          data.completed ??
          false,


        training:
          data.training ??
          data,

        duration:
        data.duration ??
        0,

      };



    } catch {


      return null;


    }


  },








  save(
  training:any,
  duration:number = 0
  ) {



    if (
      typeof window === "undefined"
    ) {

      return;

    }




    const data:StoredTraining = {


      date:
        todayString(),



      completed:false,



      training,

      duration


    };





    localStorage.setItem(

      KEY,

      JSON.stringify(data)

    );



  },








  complete(
  duration:number = 0
  ) { 



    if (
      typeof window === "undefined"
    ) {

      return;

    }




    const current =
      trainingStorage.load();





    if (
      !current
    ) {

      return;

    }





    /*
      防止重复完成

      已完成直接返回
    */


    if (
      current.completed
    ) {

      return;

    }





    current.completed =
      true;

    current.duration =
    duration;


    localStorage.setItem(

      KEY,

      JSON.stringify(current)

    );



  },









  clear() {



    if (
      typeof window === "undefined"
    ) {

      return;

    }





    localStorage.removeItem(KEY);


  },









  isToday() {



    const current =
      trainingStorage.load();




    if (
      !current
    ) {

      return false;

    }




    return (

      current.date ===
      todayString()

    );


  },

};