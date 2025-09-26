import { useState } from "react";

export default function EC2InstanceCard({ instance, onOperation, loading, onGetStatus })  {
    const [detailedStatus, setDetailedStatus] = useState(null);
    const [statusLoading, setStatusLoading] = useState(false);

    const getStatusColor = (state) => {
        switch (state) {
            case 'running': return 'text-green-400';
            case 'stopped': return 'text-red-400';
            case 'stopping': return 'text-yellow-400';
            case 'starting': return 'text-blue-400';
            case 'pending': return 'text-yellow-400';
            default: return 'text-gray-400';
        }
    };

    const getStatusBadgeColor = (state) => {
        switch (state) {
            case 'running': return 'bg-green-900 text-green-200 border-green-700';
            case 'stopped': return 'bg-red-900 text-red-200 border-red-700';
            case 'stopping': return 'bg-yellow-900 text-yellow-200 border-yellow-700';
            case 'starting': return 'bg-blue-900 text-blue-200 border-blue-700';
            case 'pending': return 'bg-yellow-900 text-yellow-200 border-yellow-700';
            default: return 'bg-gray-900 text-gray-200 border-gray-700';
        }
    };

    const handleGetStatus = async () => {
        setStatusLoading(true);
        const status = await onGetStatus(instance.instanceId);
        setDetailedStatus(status);
        setStatusLoading(false);
    };

    const instanceName = instance.tags?.find(tag => tag.key === 'Name')?.value || instance.instanceId;

    return (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 shadow-lg">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{instanceName}</h3>
                    <p className="text-sm text-gray-400 mb-1">Instance ID: {instance.instanceId}</p>
                    <p className="text-sm text-gray-400 mb-2">Type: {instance.instanceType}</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusBadgeColor(instance.state)}`}>
                        {instance.state?.toUpperCase()}
                    </div>
                    <button
                        onClick={handleGetStatus}
                        disabled={statusLoading}
                        className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white px-3 py-1 rounded-md text-sm flex items-center gap-1"
                    >
                        {statusLoading ? (
                            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        )}
                        Status
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <p className="text-sm text-gray-400">Public IP</p>
                    <p className="text-gray-200">{instance.publicIpAddress || 'Not available'}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-400">Private IP</p>
                    <p className="text-gray-200">{instance.privateIpAddress || 'Not available'}</p>
                </div>
                <div className="col-span-2">
                    <p className="text-sm text-gray-400">Launch Time</p>
                    <p className="text-gray-200">{instance.launchTime ? new Date(instance.launchTime).toLocaleString() : 'Not available'}</p>
                </div>
            </div>

            {detailedStatus && (
                <div className="bg-gray-700 rounded-lg p-4 mb-4">
                    <h4 className="text-sm font-medium text-gray-300 mb-2">Detailed Status</h4>
                    <div className="text-xs text-gray-400 space-y-1">
                        <div>
                            <span>Instance Status: {detailedStatus.status || 'N/A'}</span><br/>
                            <span>System Status: {detailedStatus.systemStatus || 'N/A'}</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex gap-2">
                <button
                    onClick={() => onOperation(instance.instanceId, 'start')}
                    disabled={instance.state === 'running' || loading}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                    {loading === 'start' ? (
                        <>
                            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Starting...
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-1-7.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Start
                        </>
                    )}
                </button>

                <button
                    onClick={() => onOperation(instance.instanceId, 'stop')}
                    disabled={instance.state === 'stopped' || instance.state === 'stopping' || loading}
                    className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                    {loading === 'stop' ? (
                        <>
                            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Stopping...
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                            </svg>
                            Stop
                        </>
                    )}
                </button>

                <button
                    onClick={() => onOperation(instance.instanceId, 'reboot')}
                    disabled={instance.state !== 'running' || loading}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                    {loading === 'reboot' ? (
                        <>
                            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Rebooting...
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Reboot
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}