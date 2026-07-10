import type { Movement } from "@/types/movement";
import type { HistoryRecord } from "@/types/history";


/**
 * 根據歷史紀錄排除最近使用過的 movement
 *
 * @param movements movement pool
 * @param history training history
 * @param limit 最近幾次不重複
 */
export function filterRecentMovements(
  movements: Movement[],
  history: HistoryRecord[],
  limit = 3
): Movement[] {


  if (
    history.length === 0
  ) {

    return movements;

  }



  const recentNames =
    history
      .slice(0, limit)
      .map(
        item =>
          item.movement.name
      );




  const filtered =
    movements.filter(
      movement =>
        !recentNames.includes(
          movement.name
        )
    );




  /*
    防止全部被排除

    例如 movement pool 很小
  */

  return filtered.length > 0
    ? filtered
    : movements;


}