import type { AbilityType } from "@/types/ability";


export interface AbilityLevelInfo {

  level: number;

  title: string;

  description: string;

}



export const abilityLevels:
Record<
  AbilityType,
  AbilityLevelInfo[]
> = {


  Timing: [

    {
      level:0,
      title:"Not Started",
      description:"还没有建立稳定节奏感。",
    },

    {
      level:1,
      title:"Beat Awareness",
      description:"可以感受到基础拍点。",
    },

    {
      level:2,
      title:"Stable Beat",
      description:"可以稳定完成一拍动作。",
    },

    {
      level:3,
      title:"Subdivision Control",
      description:"可以控制八分节奏变化。",
    },

    {
      level:4,
      title:"Rhythm Variation",
      description:"可以处理切分和复杂节奏。",
    },

    {
      level:5,
      title:"Musical Timing",
      description:"可以自由适应音乐变化。",
    },

  ],




  Direction:[

    {
      level:0,
      title:"Not Started",
      description:"还没有建立方向控制。",
    },

    {
      level:1,
      title:"Basic Direction",
      description:"可以控制上下左右基础方向。",
    },

    {
      level:2,
      title:"8 Direction",
      description:"可以稳定使用八方向。",
    },

    {
      level:3,
      title:"16 Direction",
      description:"可以进行空间变化。",
    },

    {
      level:4,
      title:"Random Direction",
      description:"可以处理随机方向变化。",
    },

    {
      level:5,
      title:"Freestyle Space",
      description:"方向选择自由自然。",
    },

  ],




  Weight:[

    {
      level:0,
      title:"Not Started",
      description:"尚未建立重心控制。",
    },

    {
      level:1,
      title:"Weight Awareness",
      description:"可以感受身体重心。",
    },

    {
      level:2,
      title:"Weight Shift",
      description:"可以进行左右重心转换。",
    },

    {
      level:3,
      title:"Dynamic Weight",
      description:"可以结合移动变化。",
    },

    {
      level:4,
      title:"Advanced Balance",
      description:"复杂动作中保持稳定。",
    },

    {
      level:5,
      title:"Natural Movement",
      description:"重心变化成为身体语言。",
    },

  ],




  HitControl:[

    {
      level:0,
      title:"Not Started",
      description:"尚未建立爆点控制。",
    },

    {
      level:1,
      title:"Basic Hit",
      description:"可以完成基础Pop。",
    },

    {
      level:2,
      title:"Power Control",
      description:"可以控制力度变化。",
    },

    {
      level:3,
      title:"Dynamic Hit",
      description:"可以切换轻重Hit。",
    },

    {
      level:4,
      title:"Tick Control",
      description:"可以完成快速精准Tick。",
    },

    {
      level:5,
      title:"Delayed Hit",
      description:"可以自由控制延迟爆点。",
    },

  ],




  Freeze:[

    {
      level:0,
      title:"Not Started",
      description:"尚未建立停顿能力。",
    },

    {
      level:1,
      title:"Beat Stop",
      description:"可以在节拍停止。",
    },

    {
      level:2,
      title:"Short Freeze",
      description:"可以控制短暂停顿。",
    },

    {
      level:3,
      title:"Random Freeze",
      description:"可以随机制造停顿。",
    },

    {
      level:4,
      title:"Long Freeze",
      description:"可以保持身体张力。",
    },

    {
      level:5,
      title:"Musical Freeze",
      description:"可以根据音乐自由冻结。",
    },

  ],




  Groove:[

    {
      level:0,
      title:"Not Started",
      description:"尚未建立Groove。",
    },

    {
      level:1,
      title:"Relax",
      description:"身体保持放松。",
    },

    {
      level:2,
      title:"Bounce",
      description:"可以保持基础律动。",
    },

    {
      level:3,
      title:"Roll",
      description:"身体可以连续流动。",
    },

    {
      level:4,
      title:"Walk Groove",
      description:"移动中保持Groove。",
    },

    {
      level:5,
      title:"Natural Groove",
      description:"Groove成为身体习惯。",
    },

  ],




  Connection:[

    {
      level:0,
      title:"Not Started",
      description:"动作之间缺少连接。",
    },

    {
      level:1,
      title:"Basic Link",
      description:"可以连接两个动作。",
    },

    {
      level:2,
      title:"Smooth Transition",
      description:"动作转换更加流畅。",
    },

    {
      level:3,
      title:"Combination",
      description:"可以组合多个动作。",
    },

    {
      level:4,
      title:"Flow",
      description:"动作之间自然连接。",
    },

    {
      level:5,
      title:"Freestyle Flow",
      description:"身体持续表达。",
    },

  ],




  Musicality:[

    {
      level:0,
      title:"Not Started",
      description:"尚未训练音乐理解。",
    },

    {
      level:1,
      title:"Beat Listening",
      description:"可以跟随基础节拍。",
    },

    {
      level:2,
      title:"Sound Awareness",
      description:"开始区分音乐元素。",
    },

    {
      level:3,
      title:"Musical Accent",
      description:"可以回应音乐变化。",
    },

    {
      level:4,
      title:"Musical Structure",
      description:"理解音乐结构。",
    },

    {
      level:5,
      title:"Musical Expression",
      description:"动作表达音乐。",
    },

  ],


};