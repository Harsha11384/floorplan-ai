import { useEffect, useState } from "react";
import { generateFloorPlanSVG } from "../../utils/generateFloorPlanSVG";

function FloorPlanPanel({ data, onModify, onSave }) {
  const [svg, setSvg] = useState(null);
  const [modifyText, setModifyText] = useState("");

  useEffect(() => {
    // Strong guard — never run SVG generation with invalid data
    if (
      !data ||
      !data.plot ||
      typeof data.plot.width !== "number" ||
      typeof data.plot.height !== "number" ||
      !Array.isArray(data.rooms) ||
      data.rooms.length === 0
    ) {
      setSvg(null);
      return;
    }

    // Normalize data before sending to SVG generator
    const safeData = {
      plot: {
        width: Number(data.plot.width),
        height: Number(data.plot.height),
      },
      rooms: data.rooms.map((room) => ({
        name: room.name,
        width: Number(room.width),
        height: Number(room.height),
      })),
    };

    try {
      const svgOutput = generateFloorPlanSVG(safeData);
      setSvg(svgOutput);
    } catch (err) {
      console.error("SVG generation failed:", err);
      setSvg(null);
    }
  }, [data]);

  const handleModify = () => {
    if (!modifyText.trim()) return;
    onModify(modifyText);
    setModifyText("");
  };

  return (
    <div className="h-full bg-gray-50 p-4 flex flex-col gap-4">
      {/* Floor Plan */}
      <div className="flex-1 flex items-center justify-center">
        {svg ? (
          <div
            className="bg-white shadow border"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <p className="text-gray-400">
            Complete the chat to generate a floor plan
          </p>
        )}
      </div>

      {/* Modify Section */}
      {data && data.plot && (
        <div className="border-t pt-3 flex gap-2 items-center">
          <input
            type="text"
            value={modifyText}
            onChange={(e) => setModifyText(e.target.value)}
            placeholder="Modify plan (e.g., Change Bedroom 2 to 18×14)"
            className="flex-1 px-3 py-2 border rounded"
          />

          <button
            onClick={handleModify}
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Modify
          </button>

          <button
            onClick={onSave}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Save Plan
          </button>
        </div>
      )}
    </div>
  );
}

export default FloorPlanPanel;