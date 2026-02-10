import { useEffect, useState } from "react";
import { getPlansApi, deletePlanApi } from "../../api/plansApi";

function SavedPlans({ onLoad }) {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    const data = await getPlansApi();
    setPlans(data);
  };

  const handleDelete = async (id) => {
    await deletePlanApi(id);
    loadPlans();
  };

  return (
    <div className="space-y-3">
      {plans.length === 0 && (
        <p className="text-gray-500 text-sm">No saved plans yet.</p>
      )}

      {plans.map((plan) => (
        <div
          key={plan._id}
          className="border p-3 rounded flex justify-between items-center"
        >
          <div>
            <p className="font-medium">{plan.name}</p>
            <p className="text-xs text-gray-500">
              {new Date(plan.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                onLoad({
                  plot: {
                    width: Number(plan.plot.width),
                    height: Number(plan.plot.height),
                  },
                  rooms: plan.rooms.map((room) => ({
                    name: room.name,
                    width: Number(room.width),
                    height: Number(room.height),
                  })),
                })
              }
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded"
            >
              Load
            </button>

            <button
              onClick={() => handleDelete(plan._id)}
              className="px-3 py-1 text-sm bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SavedPlans;