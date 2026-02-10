export function applyModification(data, instruction) {
  if (!data) return data;

  const match = instruction.match(
    /change\s+(bedroom\s*\d|kitchen|living|living\/dining)\s+to\s+(\d+)\s*[x*]\s*(\d+)/i
  );

  if (!match) {
    alert("Invalid modify instruction.");
    return data;
  }

  const [, roomName, w, h] = match;

  const updatedRooms = data.rooms.map((room) => {
    if (
      room.label.toLowerCase().includes(roomName.toLowerCase())
    ) {
      return {
        ...room,
        width: Number(w),
        height: Number(h),
      };
    }
    return room;
  });

  return {
    ...data,
    rooms: updatedRooms,
  };
}
