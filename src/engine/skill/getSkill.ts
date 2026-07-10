import type {
  AbilityType
} from "@/types/ability";


import {
  skillStorage
} from "@/lib/storage/skill";



export function getSkill(
  ability:AbilityType
):number {


  const skills =
    skillStorage.load();



  return (
    skills[ability]
    ??
    0
  );


}