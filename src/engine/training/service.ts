import {
  trainingStorage,
} from "@/lib/storage/training";

import {
  generateTraining,
} from "@/engine/generateTraining";

import type {
  Training,
} from "@/types/training";



export const trainingService = {


  load(): Training | null {


    const stored =
      trainingStorage.load();


    if (!stored) {

      return null;

    }


    return stored.training;

  },





  generate(): Training {


    const training =
      generateTraining();


    trainingStorage.save(training);


    return training;

  },





  complete() {

    trainingStorage.complete();

  },


};