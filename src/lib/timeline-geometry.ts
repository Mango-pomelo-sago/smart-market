import road from './timeline-road.json';

/** 归一化道路中心线：t 为自上而下的行程（0—1），返回车道内的横向位置（0—1）。 */
export const roadX = (t: number) =>
  0.5 + road.amplitude * Math.sin(Math.PI * 2 * road.bends * t + road.phase);

/** 中心线斜率（每单位纵向行程的横向变化），只用于决定小人朝向。 */
export const roadDx = (t: number) =>
  road.amplitude * Math.PI * 2 * road.bends * Math.cos(Math.PI * 2 * road.bends * t + road.phase);

export const ROAD_HALF_WIDTH = road.halfWidth;
