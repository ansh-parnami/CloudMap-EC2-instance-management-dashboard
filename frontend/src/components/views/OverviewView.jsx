// src/components/views/OverviewView.jsx
import MetricCard from "../charts/MetricCard";
import TimeSeriesChart from "../charts/TimeSeriesChart";

export default function OverviewView({
                                         instancesList,
                                         selectedInstance,
                                         metrics,
                                         loadingMetrics,
                                         ec2Instances
                                     }) {
    return (
        <>
            <h1 className="text-2xl font-bold mb-6 text-white">Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="bg-gray-800 text-gray-100 shadow-md rounded-xl p-6">
                    <h2 className="text-sm">Registered Instances</h2>
                    <p className="text-3xl mt-2 text-green-400">{instancesList.length}</p>
                </div>

                <div className="bg-gray-800 text-gray-100 shadow-md rounded-xl p-6">
                    <h2 className="text-sm">Selected Instance</h2>
                    <p className="mt-2">{selectedInstance ? selectedInstance.name : "—"}</p>
                    <p className="text-xs text-gray-400">{selectedInstance?.instanceId}</p>
                </div>

                <div className="bg-gray-800 text-gray-100 shadow-md rounded-xl p-6">
                    <h2 className="text-sm">Last Metrics</h2>
                    <p className="mt-2">{metrics ? `CPU avg ${metrics.avgCpu.toFixed(1)}%` : "No metrics"}</p>
                </div>

                <div className="bg-gray-800 text-gray-100 shadow-md rounded-xl p-6">
                    <h2 className="text-sm">Status</h2>
                    <div className="flex items-center justify-center mt-2">
                        <div className="text-right m">
                            <p className="text-xs text-green-400">
                                {ec2Instances.filter(i => i.state === 'running').length} Running
                            </p>
                            <p className="text-xs text-red-400">
                                {ec2Instances.filter(i => i.state === 'stopped').length} Stopped
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* quick charts for selected instance */}
            {selectedInstance ? (
                loadingMetrics ? <p className="text-gray-300">Loading metrics...</p> : metrics ? (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <MetricCard
                                title="CPU Utilization"
                                currentValue={`Current: ${metrics.cpuData?.[metrics.cpuData.length - 1]?.average?.toFixed(1) || 0}%`}
                            >
                                <TimeSeriesChart
                                    data={metrics.cpuData}
                                    dataKey="average"
                                    unit="%"
                                    formatValue={(val) => val.toFixed(1)}
                                />
                            </MetricCard>

                            <MetricCard
                                title="Network In / Out"
                                currentValue={`In: ${((metrics.netInData?.[metrics.netInData.length - 1]?.sum || 0) / 1024 / 1024).toFixed(2)} MB/s | Out: ${((metrics.netOutData?.[metrics.netOutData.length - 1]?.sum || 0) / 1024 / 1024).toFixed(2)} MB/s`}
                            >
                                <TimeSeriesChart
                                    data={metrics.netInData.map((d, i) => ({
                                        timestamp: d.timestamp,
                                        in: d.sum / 1024 / 1024, // Convert to MB/s
                                        out: (metrics.netOutData[i]?.sum || 0) / 1024 / 1024 // Convert to MB/s
                                    }))}
                                    dataKey1="in"
                                    dataKey2="out"
                                    unit=" MB/s"
                                    formatValue={(val) => val.toFixed(2)}
                                />
                            </MetricCard>

                            <MetricCard
                                title="Disk Read / Write"
                                currentValue={(!metrics?.diskReadData || metrics.diskReadData.length === 0) ?
                                    "No disk metrics available" :
                                    `Read: ${((metrics.diskReadData?.[metrics.diskReadData.length - 1]?.sum || 0) / 1024 / 1024).toFixed(2)} MB/s | Write: ${((metrics.diskWriteData?.[metrics.diskWriteData.length - 1]?.sum || 0) / 1024 / 1024).toFixed(2)} MB/s`
                                }
                            >
                                {(!metrics?.diskReadData || metrics.diskReadData.length === 0) ? (
                                    <div className="flex flex-col items-center justify-center h-full text-center p-6">
                                        <div className="text-gray-500 mb-4">
                                            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-300 font-semibold mb-2 text-lg">No disk metrics available</p>
                                        <p className="text-sm text-gray-400 max-w-xs">Please enable advanced monitoring to access disk metrics</p>
                                    </div>
                                ) : (
                                    <TimeSeriesChart
                                        data={metrics.diskReadData.map((d, i) => ({
                                            timestamp: d.timestamp,
                                            read: d.sum / 1024 / 1024, // Convert to MB/s
                                            write: (metrics?.diskWriteData?.[i]?.sum || 0) / 1024 / 1024 // Convert to MB/s
                                        }))}
                                        dataKey1="read"
                                        dataKey2="write"
                                        unit=" MB/s"
                                        formatValue={(val) => val.toFixed(2)}
                                    />
                                )}
                            </MetricCard>

                        </div>
                    </>
                ) : <p className="text-gray-400">No metrics available</p>
            ) : <p className="text-gray-400">Select or add an instance from the Instances tab</p>}
        </>
    );
}