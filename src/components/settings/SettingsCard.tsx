"use client";

import {
  useEffect,
  useState
} from "react";

import {
  useSettings
} from "@/hooks/useSettings";



export default function SettingsCard() {


  const {
    settings,
    update
  } = useSettings();



  if(!settings){

    return null;

  }




  return (

    <div className="
      rounded-xl
      border
      bg-white
      p-6
      shadow-sm
    ">


      <h2 className="
        text-lg
        font-semibold
      ">
        ⚙️ Training Settings
      </h2>





      <div className="mt-5 space-y-5">





        <div className="
          flex
          items-center
          justify-between
        ">


          <div>

            <p className="font-medium">
              Metronome
            </p>


            <p className="
              text-sm
              text-slate-500
            ">
              Enable practice beat
            </p>


          </div>





          <button

            onClick={() =>
              update({
                metronome:
                  !settings.metronome,
              })
            }


            className={`
              rounded-full
              px-4
              py-2
              text-sm
              ${
                settings.metronome
                  ? "bg-black text-white"
                  : "border"
              }
            `}

          >

            {
              settings.metronome
                ? "ON"
                : "OFF"
            }

          </button>



        </div>









        <div className="
          flex
          items-center
          justify-between
        ">


          <div>

            <p className="font-medium">
              Countdown
            </p>


            <p className="
              text-sm
              text-slate-500
            ">
              3-2-1 before practice
            </p>


          </div>





          <button

            onClick={() =>
              update({
                countdown:
                  !settings.countdown,
              })
            }


            className={`
              rounded-full
              px-4
              py-2
              text-sm
              ${
                settings.countdown
                  ? "bg-black text-white"
                  : "border"
              }
            `}

          >

            {
              settings.countdown
                ? "ON"
                : "OFF"
            }

          </button>



        </div>









        <div>


          <p className="font-medium">
            Default BPM
          </p>



          <select

            value={
              settings.defaultBpm
            }


            onChange={(e) =>
              update({
                defaultBpm:
                  Number(
                    e.target.value
                  ),
              })
            }


            className="
              mt-2
              w-full
              rounded-lg
              border
              px-3
              py-2
            "

          >

            {
              [
                80,
                90,
                100,
                110,
                120,
              ].map((bpm) => (

                <option
                  key={bpm}
                  value={bpm}
                >
                  {bpm} BPM
                </option>

              ))
            }


          </select>


        </div>






      </div>


    </div>

  );

}