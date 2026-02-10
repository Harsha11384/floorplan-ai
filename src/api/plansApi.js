const API_BASE = "http://localhost:5000";

export async function getPlansApi() {
  const res = await fetch(`${API_BASE}/api/plans`);
  if (!res.ok) throw new Error("Failed to fetch plans");
  return res.json();
}

export async function savePlanApi(plan) {
  const res = await fetch(`${API_BASE}/api/plans`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(plan),
  });

  if (!res.ok) throw new Error("Failed to save plan");
  return res.json();
}

export async function deletePlanApi(id) {
  const res = await fetch(`${API_BASE}/api/plans/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete plan");
}
