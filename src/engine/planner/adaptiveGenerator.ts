import {
  selectTrainingGoal
} from "./selectGoal";


import {
  generateExercise
} from "@/engine/exercise/generator";




export function generateAdaptiveTraining(){



const goal =
selectTrainingGoal();





return generateExercise(
goal
);



}