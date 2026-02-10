import { useState } from "react";

// Components
import Header from "./components/Header/Header";
import ChatPanel from "./components/Chat/ChatPanel";
import FloorPlanPanel from "./components/FloorPlan/FloorPlanPanel";
import SavedPlans from "./components/SavedPlans/SavedPlans";

// Utils
import { applyModification } from "./utils/applyModification";

// API
import { savePlanApi } from "./api/plansApi";

function App() {
  // -----------------------------
  // State
  // -----------------------------
  const [planData, setPlanData] = useState(null);
  const [showSaved, setShowSaved] = useState(false);

  // -----------------------------
  // Handlers
  // -----------------------------
  const handlePlanGenerated = (data) => {
    setPlanData(data);
  };

  const handleModify = (instruction) => {
    if (!planData) return;
    const updatedPlan = applyModification(planData, instruction);
    setPlanData(updatedPlan);
  };

  // -----------------------------
  // Save plan to backend
  // -----------------------------
  const handleSavePlan = async () => {
    if (!planData) {
      alert("No plan to save");
      return;
    }

    const payload = {
      name: `${planData.rooms.length} Rooms – ${planData.plot.width}x${planData.plot.height}`,
      plot: {
        width: Number(planData.plot.width),
        height: Number(planData.plot.height),
      },
      rooms: planData.rooms.map((room) => ({
        name: room.name,
        width: Number(room.width),
        height: Number(room.height),
      })),
    };

    try {
      await savePlanApi(payload);
      alert("✅ Plan saved successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save plan");
    }
  };

  // -----------------------------
  // Load plan from SavedPlans
  // -----------------------------
  const handleLoadSavedPlan = (savedPlan) => {
    if (
      !savedPlan ||
      !savedPlan.plot ||
      !savedPlan.rooms ||
      !Array.isArray(savedPlan.rooms)
    ) {
      alert("Invalid saved plan data");
      return;
    }

    const normalizedPlan = {
      plot: {
        width: Number(savedPlan.plot.width),
        height: Number(savedPlan.plot.height),
      },
      rooms: savedPlan.rooms.map((room) => ({
        name: room.name || "Room",
        width: Number(room.width),
        height: Number(room.height),
      })),
    };

    setPlanData(normalizedPlan);
    setShowSaved(false);
  };

  // -----------------------------
  // Render
  // -----------------------------
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <Header onViewSaved={() => setShowSaved(true)} />

      {/* Main layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Chat */}
        <div className="w-2/5 border-r">
          <ChatPanel onComplete={handlePlanGenerated} />
        </div>

        {/* Floor Plan */}
        <div className="w-3/5">
          <FloorPlanPanel
            data={planData}
            onModify={handleModify}
            onSave={handleSavePlan}
          />
        </div>
      </div>

      {/* Saved Plans Modal */}
      {showSaved && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[420px] max-h-[80vh] rounded shadow-lg p-6 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4">Saved Plans</h2>

            <SavedPlans onLoad={handleLoadSavedPlan} />

            <button
              onClick={() => setShowSaved(false)}
              className="mt-4 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;