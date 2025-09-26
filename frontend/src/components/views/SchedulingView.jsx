// src/components/views/SchedulingView.jsx
import ScheduleForm from "../ec2/ScheduleForm";
import SchedulesList from "../ec2/SchedulesList";

export default function SchedulingView({
                                           schedules,
                                           loadingSchedules,
                                           loadSchedules,
                                           ec2Instances,
                                           createSchedule,
                                           deleteSchedule
                                       }) {
    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-white">Instance Scheduling</h1>
                <button
                    onClick={loadSchedules}
                    disabled={loadingSchedules}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    {loadingSchedules ? 'Refreshing...' : 'Refresh'}
                </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Create Schedule Form */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 shadow-lg">
                    <h2 className="text-xl font-semibold text-white mb-4">Create New Schedule</h2>
                    <ScheduleForm
                        ec2Instances={ec2Instances}
                        onSubmit={createSchedule}
                    />
                </div>

                {/* Schedules List */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 shadow-lg">
                    <h2 className="text-xl font-semibold text-white mb-4">
                        Scheduled Tasks ({schedules.length})
                    </h2>
                    <SchedulesList
                        schedules={schedules}
                        loading={loadingSchedules}
                        onDelete={deleteSchedule}
                    />
                </div>
            </div>
        </>
    );
}