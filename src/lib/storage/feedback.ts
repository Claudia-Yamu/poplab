import type {
  TrainingFeedback
} from "@/types/evaluation";



const KEY =
"poplab_feedback";




export const feedbackStorage = {



  load():
  TrainingFeedback[] {


    if(
      typeof window === "undefined"
    ){

      return [];

    }



    try {


      return JSON.parse(
        localStorage.getItem(KEY)
        ||
        "[]"
      );


    }
    catch{


      return [];


    }


  },







  append(
    item:TrainingFeedback
  ){


    if(
      typeof window === "undefined"
    ){

      return;

    }




    const current =
      feedbackStorage.load();




    const updated = [

      item,

      ...current

    ]
    .slice(
      0,
      100
    );





    localStorage.setItem(

      KEY,

      JSON.stringify(
        updated
      )

    );


  },







  clear(){


    if(
      typeof window === "undefined"
    ){

      return;

    }



    localStorage.removeItem(
      KEY
    );


  }


};