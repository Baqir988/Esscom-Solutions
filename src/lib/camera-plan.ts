/** Example floor plans for the camera coverage diagram, drawn on a 400 × 280 canvas. */
export type PlanCamera = {
  name: string;
  covers: string;
  x: number;
  y: number;
  /** Direction the camera faces, in degrees: 0 is right, 90 is down. */
  angle: number;
  /** Field of view in degrees. */
  view: number;
  range: number;
  /** Name of the area the camera sits in. Its walls stop the view. */
  room: string;
};
export type PlanRoom = { name: string; x: number; y: number; width: number; height: number; outdoor?: boolean };
export type Plan = { id: string; name: string; rooms: PlanRoom[]; cameras: PlanCamera[] };

export const layouts: Plan[] = [
  {
    id: "home",
    name: "Home",
    rooms: [
      { name: "Driveway", x: 20, y: 180, width: 360, height: 80, outdoor: true },
      { name: "Back garden", x: 20, y: 20, width: 360, height: 50, outdoor: true },
      { name: "Lounge", x: 20, y: 70, width: 210, height: 110 },
      { name: "Rooms", x: 230, y: 70, width: 150, height: 110 },
    ],
    cameras: [
      { name: "Gate camera", covers: "the gate and driveway", x: 36, y: 196, angle: 18, view: 80, range: 250, room: "Driveway" },
      { name: "Garage camera", covers: "the parking side of the driveway", x: 364, y: 196, angle: 160, view: 80, range: 190, room: "Driveway" },
      { name: "Back camera", covers: "the back garden and wall", x: 364, y: 45, angle: 180, view: 60, range: 320, room: "Back garden" },
      { name: "Lounge camera", covers: "the main indoor area", x: 36, y: 86, angle: 35, view: 95, range: 210, room: "Lounge" },
    ],
  },
  {
    id: "shop",
    name: "Shop",
    rooms: [
      { name: "Shop floor", x: 20, y: 80, width: 260, height: 130 },
      { name: "Counter", x: 280, y: 80, width: 100, height: 130 },
      { name: "Stock room", x: 20, y: 20, width: 360, height: 60 },
      { name: "Entrance", x: 20, y: 210, width: 360, height: 50, outdoor: true },
    ],
    cameras: [
      { name: "Entrance camera", covers: "everyone coming in and out", x: 36, y: 235, angle: 0, view: 60, range: 330, room: "Entrance" },
      { name: "Floor camera", covers: "the shelves and aisles", x: 36, y: 96, angle: 35, view: 95, range: 270, room: "Shop floor" },
      { name: "Counter camera", covers: "the till and cash drawer", x: 364, y: 96, angle: 125, view: 90, range: 150, room: "Counter" },
      { name: "Stock camera", covers: "the stock room", x: 36, y: 50, angle: 0, view: 60, range: 330, room: "Stock room" },
    ],
  },
  {
    id: "warehouse",
    name: "Warehouse",
    rooms: [
      { name: "Yard", x: 20, y: 200, width: 360, height: 60, outdoor: true },
      { name: "Storage", x: 20, y: 20, width: 260, height: 180 },
      { name: "Office", x: 280, y: 20, width: 100, height: 80 },
      { name: "Loading bay", x: 280, y: 100, width: 100, height: 100 },
    ],
    cameras: [
      { name: "Yard camera", covers: "the yard and vehicle gate", x: 36, y: 230, angle: 0, view: 60, range: 340, room: "Yard" },
      { name: "Storage camera 1", covers: "one half of the storage area", x: 36, y: 36, angle: 45, view: 88, range: 190, room: "Storage" },
      { name: "Storage camera 2", covers: "the other half of the storage area", x: 264, y: 184, angle: 225, view: 88, range: 190, room: "Storage" },
      { name: "Loading camera", covers: "goods going in and out", x: 364, y: 116, angle: 135, view: 90, range: 150, room: "Loading bay" },
      { name: "Office camera", covers: "the office door and desk", x: 364, y: 36, angle: 140, view: 90, range: 130, room: "Office" },
    ],
  },
];

/** SVG path for a camera's field of view. */
export function coneOf({ x, y, angle, view, range }: PlanCamera) {
  const point = (degrees: number) => {
    const radians = (degrees * Math.PI) / 180;
    return `${(x + range * Math.cos(radians)).toFixed(1)} ${(y + range * Math.sin(radians)).toFixed(1)}`;
  };
  return `M${x} ${y}L${point(angle - view / 2)}A${range} ${range} 0 0 1 ${point(angle + view / 2)}Z`;
}
