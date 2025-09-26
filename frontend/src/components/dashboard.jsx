
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Header from "./Header";
import Sidebar from "./Sidebar";
import InstancesPanel from "./InstancesPanel";
import OverviewView from "./views/OverviewView";
import MetricsView from "./views/MetricsView";
import EC2ControlView from "./views/EC2ControlView";
import SchedulingView from "./views/SchedulingView";
import SettingsView from "./views/SettingsView";
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";

axios.defaults.baseURL = "http://localhost:8080";

export default function Dashboard() {
    const [view, setView] = useState("overview");
    const [selectedInstance, setSelectedInstance] = useState(null);
    const [metrics, setMetrics] = useState(null);
    const [loadingMetrics, setLoadingMetrics] = useState(false);
    const [instancesList, setInstancesList] = useState([]);
    const [ec2Instances, setEc2Instances] = useState([]);
    const [loadingEC2, setLoadingEC2] = useState(false);
    const [operationLoading, setOperationLoading] = useState({});
    const [schedules, setSchedules] = useState([]);
    const [loadingSchedules, setLoadingSchedules] = useState(false);


    const loadInstancesList = useCallback(() => {
        axios.get("/instances").then(res => {
            setInstancesList(res.data || []);
            // auto-select first if none selected
            if (!selectedInstance && (res.data || []).length > 0) {
                setSelectedInstance(res.data[0]);
            }
        }).catch(err => console.error(err));
    }, [selectedInstance]);

    const loadEC2Instances = useCallback(async () => {
        setLoadingEC2(true);
        try {
            const response = await axios.get("/ec2/list");
            const instances = response.data?.map(instance => ({
                instanceId: instance.instanceId,
                instanceType: instance.type,
                state: instance.state,
                publicIpAddress: null, // Not provided in simplified response
                privateIpAddress: null, // Not provided in simplified response
                launchTime: null, // Not provided in simplified response
                tags: [] // Not provided in simplified response
            })) || [];
            setEc2Instances(instances);
        } catch (error) {
            console.error("Failed to load EC2 instances:", error);
            setEc2Instances([]);
        } finally {
            setLoadingEC2(false);
        }
    }, []);


    const handleEC2Operation = async (instanceId, operation) => {
        setOperationLoading(prev => ({ ...prev, [instanceId]: operation }));
        try {
            const response = await axios.post(`/ec2/${operation}/${instanceId}`);
            console.log(response.data.message); // Now it's a JSON object with message
            // Refresh EC2 instances list after operation
            setTimeout(() => loadEC2Instances(), 2000); // Wait 2 seconds then refresh
        } catch (error) {
            console.error(`Failed to ${operation} instance:`, error);
        } finally {
            setOperationLoading(prev => ({ ...prev, [instanceId]: null }));
        }
    };

    const getInstanceStatus = async (instanceId) => {
        try {
            const response = await axios.get(`/ec2/status/${instanceId}`);
            return response.data; // Now returns simplified status object
        } catch (error) {
            console.error(`Failed to get status for instance ${instanceId}:`, error);
            return null;
        }
    };

    const loadSchedules = useCallback(async () => {
        setLoadingSchedules(true);
        try {
            const response = await axios.get("/ec2/schedule");
            setSchedules(response.data || []);
        } catch (error) {
            console.error("Failed to load schedules:", error);
            setSchedules([]);
        } finally {
            setLoadingSchedules(false);
        }
    }, []);


    const createSchedule = async (scheduleData) => {
        try {
            await axios.post("/ec2/schedule", scheduleData);
            loadSchedules(); // Refresh list
            return true;
        } catch (error) {
            console.error("Failed to create schedule:", error);
            return false;
        }
    };


    const deleteSchedule = async (scheduleId) => {
        try {
            await axios.delete(`/ec2/schedule/${scheduleId}`);
            loadSchedules();
            return true;
        } catch (error) {
            console.error("Failed to delete schedule:", error);
            return false;
        }
    };

    useEffect(() => {
        loadInstancesList();

        if (view === "overview") {
            loadEC2Instances();
        }
    }, [loadInstancesList, view]);


    useEffect(() => {
        if (view === "ec2-control") {
            loadEC2Instances();
        }
    }, [view, loadEC2Instances]);


    useEffect(() => {
        if (view === "scheduling") {
            loadSchedules();
            loadEC2Instances(); // Need EC2 instances for the dropdown
        }
    }, [view, loadSchedules, loadEC2Instances]);

    useEffect(() => {
        let cancelled = false;
        if (!selectedInstance) {
            setMetrics(null);
            return;
        }

        const fetchMetrics = () => {
            setLoadingMetrics(true);
            axios.get(`/metrics/instance/${selectedInstance.instanceId}`)
                .then(res => { if (!cancelled) setMetrics(res.data); })
                .catch(err => {
                    console.error(err);
                    if (!cancelled) setMetrics(null);
                })
                .finally(() => { if (!cancelled) setLoadingMetrics(false); });
        };

        fetchMetrics();
        // auto-refresh
        const id = setInterval(fetchMetrics, 500000);
        return () => { cancelled = true; clearInterval(id); };
    }, [selectedInstance]);

    return (
        <div className="flex w-full">
            <Header />
            <Sidebar onSelect={setView} />

            <main className="flex-1 pt-20 pl-60 p-6 min-h-screen" style={{ backgroundColor: "#1e2930" }}>
                {view === "overview" && (
                    <OverviewView
                        instancesList={instancesList}
                        selectedInstance={selectedInstance}
                        metrics={metrics}
                        loadingMetrics={loadingMetrics}
                        ec2Instances={ec2Instances}
                    />
                )}

                {view === "instances" && (
                    <div>
                        <InstancesPanel onSelectInstance={(inst) => {
                            setSelectedInstance(inst);
                            setView('overview');
                        }} />
                    </div>
                )}

                {view === "metrics" && (
                    <MetricsView
                        selectedInstance={selectedInstance}
                        metrics={metrics}
                        loadingMetrics={loadingMetrics}
                    />
                )}

                {view === "ec2-control" && (
                    <EC2ControlView
                        ec2Instances={ec2Instances}
                        loadingEC2={loadingEC2}
                        loadEC2Instances={loadEC2Instances}
                        handleEC2Operation={handleEC2Operation}
                        operationLoading={operationLoading}
                        getInstanceStatus={getInstanceStatus}
                    />
                )}

                {view === "scheduling" && (
                    <SchedulingView
                        schedules={schedules}
                        loadingSchedules={loadingSchedules}
                        loadSchedules={loadSchedules}
                        ec2Instances={ec2Instances}
                        createSchedule={createSchedule}
                        deleteSchedule={deleteSchedule}
                    />
                )}

                {view === "settings" && <SettingsView />}
            </main>
        </div>
    );

}

