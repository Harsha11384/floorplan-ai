export function generateFloorPlanSVG(data) {
  if (
    !data ||
    !data.plot ||
    typeof data.plot.width !== "number" ||
    typeof data.plot.height !== "number" ||
    !Array.isArray(data.rooms)
  ) {
    return `<svg width="400" height="200">
      <text x="20" y="100">Invalid floor plan data</text>
    </svg>`;
  }

  const SCALE = 10;
  const PADDING = 20;

  const plotW = data.plot.width * SCALE;
  const plotH = data.plot.height * SCALE;

  const rooms = data.rooms.filter(
    (r) =>
      typeof r.width === "number" &&
      typeof r.height === "number"
  );

  let svgParts = [];

  // ---------- ZONE POSITIONS ----------
  const positions = [
    { label: "Living / Dining", x: PADDING, y: PADDING },
    { label: "Kitchen", x: plotW / 2 + PADDING / 2, y: PADDING },
    { label: "Bedroom 1", x: PADDING, y: plotH / 2 + PADDING },
    { label: "Bedroom 2", x: plotW / 2 + PADDING / 2, y: plotH / 2 + PADDING },
  ];

  rooms.slice(0, 4).forEach((room, index) => {
    const pos = positions[index];
    if (!pos) return;

    svgParts.push(
      drawRoom(
        {
          ...room,
          displayName: pos.label,
        },
        pos.x,
        pos.y,
        SCALE
      )
    );
  });

  return `
  <svg width="${plotW}" height="${plotH}"
       viewBox="0 0 ${plotW} ${plotH}"
       xmlns="http://www.w3.org/2000/svg">

    <!-- Plot -->
    <rect x="0" y="0" width="${plotW}" height="${plotH}"
          fill="white" stroke="black" stroke-width="2"/>

    ${svgParts.join("\n")}

  </svg>
  `;
}

function drawRoom(room, x, y, scale) {
  const w = room.width * scale;
  const h = room.height * scale;

  return `
    <rect x="${x}" y="${y}"
          width="${w}" height="${h}"
          fill="none" stroke="black" stroke-width="2"/>

    <text x="${x + w / 2}" y="${y + h / 2 - 8}"
          text-anchor="middle" font-size="12" font-weight="bold">
      ${room.displayName}
    </text>

    
    <text x="${x + w / 2}" y="${y + h / 2 + 10}"
          text-anchor="middle" font-size="11">
      ${room.width} ft × ${room.height} ft
    </text>
  `;
}