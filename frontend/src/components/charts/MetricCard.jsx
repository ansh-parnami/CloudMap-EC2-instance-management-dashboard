export default function MetricCard({ title, children, currentValue }) {
    return (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-gray-100 rounded-xl p-6 mb-8 shadow-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-4 text-gray-100">{title}</h2>
            <div className="h-72 mb-3">{children}</div>
            {currentValue && (
                <div className="text-center pt-2 border-t border-gray-600">
                    <p className="text-sm text-gray-300 font-medium">{currentValue}</p>
                </div>
            )}
        </div>
    );
}