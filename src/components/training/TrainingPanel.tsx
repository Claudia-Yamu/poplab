"use client";


import type {
  Training,
} from "@/types/training";



interface Props {

  training: Training;

  status:
    | "countdown"
    | "training"
    | "paused"
    | "completed";

  onPause: () => void;

  onResume: () => void;

  onComplete: () => void;

}



export default function TrainingPanel({

  training,

  status,

  onPause,

  onResume,

  onComplete,

}: Props) {


  return (

    <div className="rounded-xl border bg-white p-6 shadow-sm space-y-6">


      <h2 className="text-xl font-bold">

        🔥 Training Session

      </h2>



      <div>

        <p className="text-sm text-slate-500">

          Movement

        </p>


        <p className="text-2xl font-bold">

          {training.movement.name}

        </p>

      </div>





      <div className="grid grid-cols-3 gap-4">


        <div>

          <p className="text-sm text-slate-500">

            Direction

          </p>

          <p className="font-semibold">

            {training.parameters.directions.join(" ")}

          </p>

        </div>



        <div>

          <p className="text-sm text-slate-500">

            Rhythm

          </p>

          <p className="font-semibold">

            {training.parameters.rhythm}

          </p>

        </div>




        <div>

          <p className="text-sm text-slate-500">

            BPM

          </p>

          <p className="font-semibold">

            {training.parameters.bpm}

          </p>

        </div>



      </div>





      <div className="flex gap-3">


        {
          status === "training" && (

            <button

              onClick={onPause}

              className="rounded bg-slate-200 px-4 py-2"

            >

              Pause

            </button>

          )

        }





        {
          status === "paused" && (

            <button

              onClick={onResume}

              className="rounded bg-slate-200 px-4 py-2"

            >

              Resume

            </button>

          )

        }





        {

          (status === "training" ||
           status === "paused") &&


          (

            <button

              onClick={onComplete}

              className="rounded bg-black px-4 py-2 text-white"

            >

              Complete

            </button>

          )

        }


      </div>


    </div>

  );

}