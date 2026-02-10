import { parseRoomSize } from "./parseRoomSize";

export function normalizeRequirements(answers) {
  // Parse plot
  const plotMatch = answers.dimensions?.match(/(\d+)\s*[*xX]\s*(\d+)/);
  if (!plotMatch) {
    throw new Error("Invalid plot dimensions");
  }

  const plot = {
    width: Number(plotMatch[1]),
    height: Number(plotMatch[2]),
    unit: "ft",
  };

  // Parse bedroom size
  const bedroomSize = parseRoomSize(answers.bedrooms);
  if (!bedroomSize) {
    throw new Error("Invalid bedroom size");
  }

  // Parse kitchen size
  const kitchenSize = parseRoomSize(answers.kitchen);

  // Parse living/dining size
  const livingSize = parseRoomSize(answers.livingDining);

  const rooms = [
    {
      id: "living",
      label: "Living / Dining",
      ...livingSize,
      required: true,
    },
    {
      id: "kitchen",
      label: "Kitchen",
      ...kitchenSize,
      required: true,
    },
    {
      id: "bedroom1",
      label: "Bedroom 1",
      ...bedroomSize,
      required: true,
    },
    {
      id: "bedroom2",
      label: "Bedroom 2",
      ...bedroomSize,
      required: true,
    },
  ];

  return { plot, rooms };
}
