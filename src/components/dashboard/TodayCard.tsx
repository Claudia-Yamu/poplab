"use client";


import {
  useTraining
} from "@/hooks/useTraining";

import Countdown from "@/components/training/Countdown";
import TrainingTimer from "@/components/training/TrainingTimer";
import Metronome from "@/components/training/Metronome";
import PracticeHeader from "@/components/training/PracticeHeader";

import {
  settingsStorage,
} from "@/lib/storage/settings";

import {
  useTrainingFeedback
} from "@/hooks/useTrainingFeedback";


import FeedbackPanel from "@/components/training/FeedbackPanel";

function renderDifficulty(level?: number) {

  const value =
    Math.max(
      1,
      Math.min(level ?? 1, 5)
    );


  return (
    "★".repeat(value) +
    "☆".repeat(5 - value)
  );

}



export default function TodayCard() {
  
  const {

    training,

    status,

    duration,

    setDuration,

    regenerate,

    startTraining,

    countdownFinished,

    pauseTraining,

    resumeTraining,

    completeTraining,


  } = useTraining();

  const feedback =
  useTrainingFeedback(
  training,
  duration
  );

  if (!training) {

    return (

      <div className="
        rounded-xl
        border
        bg-white
        p-6
      ">

        Loading...

      </div>

    );

  }





  const settings =
    settingsStorage.load();





  /*
    Completed 狀態獨立顯示
  */

  if (
    status === "completed"
  ) {


    return (

      <div className="
        rounded-xl
        border
        bg-white
        p-6
        shadow-sm
      ">


        <div className="
          text-center
        ">


          <h2 className="
            text-2xl
            font-bold
          ">

            🎉 Training Complete

          </h2>



          <p className="
            mt-4
            text-xl
            font-semibold
          ">

            {training.name}

          </p>



          <p className="
            mt-2
            text-slate-500
          ">

            {
              training.parameters.directions.join(" ")
              }
              {" · "}
              {
              training.parameters.rhythm
              }
              {" · "}
              {
              training.parameters.bpm
              } BPM

          </p>





          <div className="
            mt-6
            rounded-lg
            bg-slate-100
            p-4
          ">


            <p className="
              text-sm
              text-slate-500
            ">

              Practice Time

            </p>



            <p className="
              mt-1
              text-3xl
              font-bold
            ">

              {duration}s

            </p>


          </div>





          <p className="
            mt-5
            text-green-600
          ">

            🔥 Great job!

          </p>



        </div>


      </div>

    );

  }






  const practiceMode =
    status === "countdown" ||
    status === "training" ||
    status === "paused";







  return (
    <>

    <div className="
      rounded-xl
      border
      bg-white
      p-6
      shadow-sm
    ">



      {
        practiceMode ? (


          <>

            <PracticeHeader

              movement={training.name}

              direction={
              training.parameters.directions.join(" ")
              }

              rhythm={
                training.parameters.rhythm
              }

              bpm={
                training.parameters.bpm
              }

            />




            {
              status === "countdown" && (

                <div className="mt-6">

                  <Countdown
                    onFinish={
                      countdownFinished
                    }
                  />

                </div>

              )
            }







            {
              (
                status === "training" ||
                status === "paused"
              ) && (


                <>


                  <div className="mt-6">

                  <TrainingTimer

                    running={
                      status === "training"
                    }

                    onTick={
                      setDuration
                    }

                  />

                  </div>






                  {
                    settings.metronome && (

                      <Metronome

                        bpm={
                          training.parameters.bpm
                        }

                        running={
                          status === "training"
                        }

                      />

                    )
                  }





                </>


              )

            }







            <div className="
              mt-6
              flex
              gap-3
            ">



              {
                status === "training" && (

                  <button

                    onClick={
                      pauseTraining
                    }

                    className="
                      flex-1
                      rounded-lg
                      border
                      px-4
                      py-3
                    "

                  >

                    ⏸ Pause

                  </button>

                )
              }







              {
                status === "paused" && (

                  <button

                    onClick={
                      resumeTraining
                    }

                    className="
                      flex-1
                      rounded-lg
                      bg-black
                      px-4
                      py-3
                      text-white
                    "

                  >

                    ▶ Resume

                  </button>

                )
              }







              <button

                onClick={
                  feedback.open
                }


                className="
                  flex-1
                  rounded-lg
                  bg-green-600
                  px-4
                  py-3
                  text-white
                "

              >

                ✅ Complete

              </button>



            </div>


          </>



        ) : (



          <>


            <p className="text-sm text-slate-500">

              Today's Practice

            </p>





            <h2 className="
              mt-2
              text-3xl
              font-bold
            ">

              {training.name}

            </h2>






            <div className="
              mt-5
              flex
              flex-wrap
              gap-2
            ">


              <span className="
                rounded-full
                bg-slate-100
                px-3
                py-1
                text-sm
              ">

                {training.parameters.directions.join(" ")}

              </span>




              <span className="
                rounded-full
                bg-slate-100
                px-3
                py-1
                text-sm
              ">

                {training.parameters.rhythm}

              </span>





              <span className="
                rounded-full
                bg-slate-100
                px-3
                py-1
                text-sm
              ">

                {training.parameters.bpm} BPM

              </span>



            </div>







            <div className="mt-5">


              <p className="text-sm text-slate-500">

                Difficulty

              </p>



              <p className="font-medium">

                {
                  renderDifficulty(
                    training.movement?.difficulty
                  )
                }

              </p>


            </div>







            <div className="
              mt-6
              flex
              gap-3
            ">



              <button

                onClick={
                  startTraining
                }

                className="
                  flex-1
                  rounded-lg
                  bg-black
                  px-4
                  py-3
                  text-white
                "

              >

                ▶ Start Practice

              </button>




              <button

                onClick={
                  regenerate
                }

                className="
                  rounded-lg
                  border
                  px-4
                  py-3
                "

              >

                ↻

              </button>


            </div>

            
          </>


        )

      }



    </div>

          <FeedbackPanel

            visible={
              feedback.visible
            }


            feeling={
              feedback.feeling
            }


            accuracy={
              feedback.accuracy
            }


            setFeeling={
              feedback.setFeeling
            }


            setAccuracy={
              feedback.setAccuracy
            }


            onCancel={
              feedback.close
            }


            onSubmit={()=>{

            const result =
            feedback.submit();


            if(result){

            completeTraining(
            duration,
            result.feeling,
            result.accuracy
            );

            }

            }}


          />

     </>


  );

}