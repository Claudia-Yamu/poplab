const KEY = "poplab_settings";


export interface Settings {

  metronome: boolean;

  countdown: boolean;

  defaultBpm: number;

}



const defaultSettings: Settings = {

  metronome: true,

  countdown: true,

  defaultBpm: 100,

};



export const settingsStorage = {


  load(): Settings {

    if (
      typeof window === "undefined"
    ) {
      return defaultSettings;
    }


    try {

      const saved =
        localStorage.getItem(KEY);


      if (!saved) {

        return defaultSettings;

      }


      return {
        ...defaultSettings,
        ...JSON.parse(saved),
      };


    } catch {

      return defaultSettings;

    }

  },




  save(settings: Settings) {

    if (
      typeof window === "undefined"
    ) {
      return;
    }


    localStorage.setItem(
      KEY,
      JSON.stringify(settings)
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

};