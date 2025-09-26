import { useState } from "react";

export default function SchedulesList({ schedules, loading, onDelete })

{
    const [deleting, setDeleting] = useState({});

    const handleDelete = async (scheduleId) => {
        if (!confirm('Are you sure you want to delete this schedule?')) return;

        setDeleting(prev => ({ ...prev, [scheduleId]: true }));
        const success = await onDelete(scheduleId);
        if (!success) {
            alert('Failed to delete schedule');
        }
        setDeleting(prev => ({ ...prev, [scheduleId]: false }));
    };

    const getActionColor = (action) => {
        switch (action) {
            case 'start': return 'text-green-400';
            case 'stop': return 'text-red-400';
            case 'reboot': return 'text-yellow-400';
            default: return 'text-gray-400';
        }
    };

    const getActionIcon = (action) => {
        switch (action) {
            case 'start':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-1-7.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                );
            case 'stop':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                    </svg>
                );
            case 'reboot':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                );
            default:
                return null;
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-32">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                <span className="ml-3 text-gray-300">Loading schedules...</span>
            </div>
        );
    }

    if (schedules.length === 0) {
        return (
            <div className="text-center py-8">
                <div className="text-gray-400 mb-4">
                    <svg className="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <p className="text-gray-300 font-medium mb-1">No schedules found</p>
                <p className="text-sm text-gray-400">Create your first schedule using the form</p>
            </div>
        );
    }

    return (
        <div className="space-y-3 max-h-96 overflow-y-auto">
            {schedules.map(schedule => (
                <div key={schedule.id} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={getActionColor(schedule.action)}>
                                    {getActionIcon(schedule.action)}
                                </span>
                                <span className={`font-medium ${getActionColor(schedule.action)}`}>
                                    {schedule.action.toUpperCase()}
                                </span>
                                {schedule.executed && (
                                    <span className="bg-green-900 text-green-200 px-2 py-1 rounded-full text-xs border border-green-700">
                                        EXECUTED
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-gray-300">Instance: {schedule.instanceId}</p>
                            <p className="text-xs text-gray-400">
                                {new Date(schedule.scheduledTime).toLocaleString()}
                            </p>
                        </div>
                        <button
                            onClick={() => handleDelete(schedule.id)}
                            disabled={deleting[schedule.id]}
                            className="text-red-400 hover:text-red-300 disabled:text-gray-500 p-1"
                        >
                            {deleting[schedule.id] ? (
                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
