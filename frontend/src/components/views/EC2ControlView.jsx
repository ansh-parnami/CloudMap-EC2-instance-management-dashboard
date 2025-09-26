// src/components/views/EC2ControlView.jsx
import EC2InstanceCard from "../ec2/EC2InstanceCard";

export default function EC2ControlView({
                                           ec2Instances,
                                           loadingEC2,
                                           loadEC2Instances,
                                           handleEC2Operation,
                                           operationLoading,
                                           getInstanceStatus
                                       }) {
    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-white">EC2 Instance Control</h1>
                <button
                    onClick={loadEC2Instances}
                    disabled={loadingEC2}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg flex items-center gap-4 m-2.5"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    {loadingEC2 ? 'Refreshing...' : 'Refresh'}
                </button>
            </div>

            {loadingEC2 ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                    <span className="ml-3 text-gray-300">Loading EC2 instances...</span>
                </div>
            ) : ec2Instances.length > 0 ? (
                <div className="grid gap-6">
                    {ec2Instances.map((instance) => (
                        <EC2InstanceCard
                            key={instance.instanceId}
                            instance={instance}
                            onOperation={handleEC2Operation}
                            loading={operationLoading[instance.instanceId]}
                            onGetStatus={getInstanceStatus}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <p className="text-gray-300 font-semibold mb-2">No EC2 instances found</p>
                    <p className="text-sm text-gray-400">Make sure your AWS credentials are configured properly</p>
                </div>
            )}
        </>
    );
}