export function parseRoomSize(text) {
  if (!text) return null;

  const match = text.match(/(\d+)\s*[*xX]\s*(\d+)/);
  if (!match) return null;

  return {
    width: Number(match[1]),
    height: Number(match[2]),
  };
}
