export function validateLayout(data) {
  const { plot, rooms } = data;

  const plotArea = plot.width * plot.height;

  let totalRoomArea = 0;

  for (const room of rooms) {
    if (!room.width || !room.height) {
      return `Invalid dimensions for ${room.label}`;
    }

    if (room.width > plot.width || room.height > plot.height) {
      return `${room.label} (${room.width}×${room.height} ft) does not fit inside the plot`;
    }

    totalRoomArea += room.width * room.height;
  }

  if (totalRoomArea > plotArea) {
    return "Total room area exceeds plot capacity";
  }

  return null; // VALID
}
