import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend,
} from "recharts";

export default function TimeSeriesChart({
                                            data,
                                            dataKey,
                                            dataKey1,
                                            dataKey2,
                                            unit = "",
                                            formatValue = (val) => val,
                                        }) {

    const transformed = (data || [])
        .map((d) => ({
            ...d,
            timestamp: new Date(d.timestamp).getTime(),
        }))
        .sort((a, b) => a.timestamp - b.timestamp);


    const customTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 shadow-xl">
                    <p className="text-gray-300 text-sm mb-2">
                        {new Date(label).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </p>
                    {payload.map((entry, index) => (
                        <p
                            key={index}
                            style={{ color: entry.color }}
                            className="text-sm font-medium"
                        >
                            {`${entry.name}: ${formatValue(entry.value)}${unit}`}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
                data={transformed}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.5} />
                <XAxis
                    dataKey="timestamp"
                    type="number"
                    scale="time"
                    domain={["auto", "auto"]}
                    tickFormatter={(val) =>
                        new Date(val).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                        })
                    }
                    tick={{ fill: "#9ca3af", fontSize: 11 }}
                    axisLine={{ stroke: "#4b5563" }}
                    tickLine={{ stroke: "#4b5563" }}
                />
                <YAxis
                    tick={{ fill: "#9ca3af", fontSize: 11 }}
                    axisLine={{ stroke: "#4b5563" }}
                    tickLine={{ stroke: "#4b5563" }}
                    tickFormatter={(value) => `${formatValue(value)}${unit}`}
                />
                <Tooltip content={customTooltip} />
                <Legend
                    wrapperStyle={{ color: "#d1d5db", fontSize: "12px" }}
                    iconType="line"
                />

                {dataKey && (
                    <Line
                        type="monotone"
                        dataKey={dataKey}
                        stroke="#60a5fa"
                        strokeWidth={3}
                        dot={false}
                        activeDot={{
                            r: 4,
                            stroke: "#60a5fa",
                            strokeWidth: 2,
                            fill: "#1e40af",
                        }}
                        name={dataKey}
                    />
                )}
                {dataKey1 && (
                    <Line
                        type="monotone"
                        dataKey={dataKey1}
                        stroke="#34d399"
                        strokeWidth={3}
                        dot={false}
                        activeDot={{
                            r: 4,
                            stroke: "#34d399",
                            strokeWidth: 2,
                            fill: "#059669",
                        }}
                        name={dataKey1}
                    />
                )}
                {dataKey2 && (
                    <Line
                        type="monotone"
                        dataKey={dataKey2}
                        stroke="#f87171"
                        strokeWidth={3}
                        dot={false}
                        activeDot={{
                            r: 4,
                            stroke: "#f87171",
                            strokeWidth: 2,
                            fill: "#dc2626",
                        }}
                        name={dataKey2}
                    />
                )}
            </LineChart>
        </ResponsiveContainer>
    );
}
