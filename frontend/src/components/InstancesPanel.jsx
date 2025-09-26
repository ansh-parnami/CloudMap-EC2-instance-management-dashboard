
import { useEffect, useState } from "react";
import axios from "axios";

export default function InstancesPanel({ onSelectInstance }) {
    const [instances, setInstances] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        instanceId: "",
        name: "",
        region: "ap-south-1",
        type: "",
        tags: ""
    });
    const [error, setError] = useState("");

    useEffect(() => {
        fetchInstances();
    }, []);

    function fetchInstances() {
        setLoading(true);
        axios.get("/instances")
            .then(res => setInstances(res.data || []))
            .catch(err => {
                console.error(err);
                setError("Failed to fetch instances");
            })
            .finally(() => setLoading(false));
    }

    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleAdd(e) {
        e.preventDefault();
        setError("");
        if (!form.instanceId || !form.name || !form.region) {
            setError("instanceId, name and region are required");
            return;
        }
        axios.post("/instances", form)
            .then(() => {
                fetchInstances();
                setForm({ instanceId: "", name: "", region: "ap-south-1", type: "", tags: "" });
            })
            .catch(err => {
                console.error(err);
                setError("Failed to add instance");
            });
    }

    function handleDelete(id) {
        if (!confirm("Delete this instance?")) return;
        axios.delete(`/instances/${id}`)
            .then(() => fetchInstances())
            .catch(err => {
                console.error(err);
                setError("Failed to delete");
            });
    }

    return (
        <div className="text-gray-100">
            <h2 className="text-6xl font-bold text-white">Instances</h2>

            <form onSubmit={handleAdd} className="bg-gray-800 p-4 rounded-lg mb-6 shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input name="instanceId" value={form.instanceId} onChange={handleChange}
                           placeholder="i-0abcd1234..." className="p-2 rounded bg-gray-700" />
                    <input name="name" value={form.name} onChange={handleChange}
                           placeholder="Friendly name" className="p-2 rounded bg-gray-700" />
                    <input name="region" value={form.region} onChange={handleChange}
                           placeholder="ap-south-1" className="p-2 rounded bg-gray-700" />
                    <input name="type" value={form.type} onChange={handleChange}
                           placeholder="t3.micro" className="p-2 rounded bg-gray-700" />
                    <input name="tags" value={form.tags} onChange={handleChange}
                           placeholder="production,backend" className="p-2 rounded bg-gray-700 col-span-2" />
                </div>

                {error && <p className="text-red-400 mt-2">{error}</p>}

                <div className="mt-3">
                    <button className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">Add Instance</button>
                </div>
            </form>

            <div className="bg-gray-800 p-4 rounded-lg shadow-md">
                <h3 className="font-medium mb-3">Registered Instances</h3>
                {loading ? <p className="text-gray-300">Loading...</p> : null}
                {instances.length === 0 && !loading && <p className="text-gray-400">No instances registered</p>}

                <ul className="space-y-3">
                    {instances.map(inst => (
                        <li key={inst.id} className="flex items-center justify-between bg-gray-700 p-3 rounded">
                            <div className="m-2">
                                <div className="text-sm text-gray-200 font-semibold">{inst.name}</div>
                                <div className="text-xs text-gray-400">{inst.instanceId} • {inst.region} • {inst.type || '—'}</div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button onClick={() => onSelectInstance(inst)} className="px-3 py-1 bg-green-600 rounded hover:bg-green-700 text-sm">
                                    Select
                                </button>
                                <button onClick={() => handleDelete(inst.id)} className="px-3 py-1 bg-red-600 rounded hover:bg-red-700 text-sm">
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
