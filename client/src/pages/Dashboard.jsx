import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [apps, setApps] = useState([]);

  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied"
  });

  // 🔎 SEARCH + FILTER
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // ================= FETCH =================
  const fetchApps = async () => {
    try {
      const res = await API.get("/apps");
      setApps(res.data || []);
    } catch (err) {
      console.log(err);
      setApps([]);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  // ================= ADD =================
  const addApp = async () => {
    if (!form.company || !form.role) return;

    await API.post("/apps", form);
    setForm({ company: "", role: "", status: "Applied" });
    fetchApps();
  };

  // ================= DELETE =================
  const deleteApp = async (id) => {
    await API.delete(`/apps/${id}`);
    fetchApps();
  };

  // ================= UPDATE STATUS =================
  const updateStatus = async (id, status) => {
    await API.put(`/apps/${id}`, { status });
    fetchApps();
  };

  // ================= FILTER LOGIC =================
  const filteredApps = apps.filter((app) => {
    const matchSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || app.status === filter;

    return matchSearch && matchFilter;
  });

  // ================= STATS =================
  const total = apps.length;
  const applied = apps.filter(a => a.status === "Applied").length;
  const interview = apps.filter(a => a.status === "Interview").length;
  const offer = apps.filter(a => a.status === "Offer").length;
  const rejected = apps.filter(a => a.status === "Rejected").length;

  // ================= STATUS COLOR =================
  const getColor = (status) => {
    switch (status) {
      case "Applied": return "bg-blue-500";
      case "Interview": return "bg-yellow-500";
      case "Offer": return "bg-green-500";
      case "Rejected": return "bg-red-500";
      default: return "bg-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        🚀 Job Application Tracker
      </h1>

      {/* STATS */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-3 rounded shadow">Total: {total}</div>
        <div className="bg-white p-3 rounded shadow">Applied: {applied}</div>
        <div className="bg-white p-3 rounded shadow">Interview: {interview}</div>
        <div className="bg-white p-3 rounded shadow">Offer: {offer}</div>
        <div className="bg-white p-3 rounded shadow">Rejected: {rejected}</div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Search company or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </div>

      {/* ADD FORM */}
      <div className="bg-white p-4 rounded shadow flex gap-2 mb-6">
        <input
          className="border p-2 rounded w-full"
          placeholder="Company"
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Role"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        />

        <select
          className="border p-2 rounded"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button
          onClick={addApp}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* LIST */}
      <div className="grid gap-4">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="bg-white p-4 rounded shadow hover:shadow-lg transition flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-semibold">
                {app.company}
              </h2>
              <p className="text-gray-500">{app.role}</p>

              <span
                className={`text-white text-xs px-2 py-1 rounded ${getColor(
                  app.status
                )}`}
              >
                {app.status}
              </span>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-2">
              <button
                onClick={() => updateStatus(app.id, "Interview")}
                className="bg-yellow-400 px-2 py-1 rounded text-sm"
              >
                Interview
              </button>

              <button
                onClick={() => updateStatus(app.id, "Offer")}
                className="bg-green-500 px-2 py-1 rounded text-sm text-white"
              >
                Offer
              </button>

              <button
                onClick={() => deleteApp(app.id)}
                className="bg-red-500 px-2 py-1 rounded text-sm text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}