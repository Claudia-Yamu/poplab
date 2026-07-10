"use client";

import {
  useEffect,
  useState,
} from "react";


import {
  settingsStorage,
  Settings,
} from "@/lib/storage/settings";



export function useSettings() {


  const [
    settings,
    setSettings
  ] = useState<Settings | null>(
    null
  );




  useEffect(() => {


    setSettings(
      settingsStorage.load()
    );


  }, []);






  function update(
    value: Partial<Settings>
  ) {


    if(!settings){

      return;

    }



    const next = {

      ...settings,

      ...value,

    };



    setSettings(
      next
    );



    settingsStorage.save(
      next
    );


  }






  return {

    settings,

    update,

  };


}