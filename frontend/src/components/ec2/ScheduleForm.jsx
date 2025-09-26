import { useState } from "react";

export default function ScheduleForm({ ec2Instances, onSubmit })

{
    const [formData, setFormData] = useState({
        instanceId: '',
        action: '',
        scheduledTime: ''
    });
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.instanceId || !formData.action || !formData.scheduledTime) {
            alert('Please fill in all fields');
            return;
        }

        setSubmitting(true);
        const success = await onSubmit({
            instanceId: formData.instanceId,
            action: formData.action,
            scheduledTime: formData.scheduledTime
        });

        if (success) {
            setFormData({ instanceId: '', action: '', scheduledTime: '' });
            alert('Schedule created successfully!');
        } else {
            alert('Failed to create schedule');
        }
        setSubmitting(false);
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    // Get minimum datetime (current time + 1 minute)
    const getMinDateTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() + 1);
        return now.toISOString().slice(0, 16);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    EC2 Instance
                </label>
                <select
                    value={formData.instanceId}
                    onChange={(e) => handleChange('instanceId', e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                    required
                >
                    <option value="">Select an instance</option>
                    {ec2Instances.map(instance => (
                        <option key={instance.instanceId} value={instance.instanceId}>
                            {instance.instanceId} ({instance.instanceType})
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Action
                </label>
                <select
                    value={formData.action}
                    onChange={(e) => handleChange('action', e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                    required
                >
                    <option value="">Select an action</option>
                    <option value="start">Start Instance</option>
                    <option value="stop">Stop Instance</option>
                    <option value="reboot">Reboot Instance</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Scheduled Time
                </label>
                <input
                    type="datetime-local"
                    value={formData.scheduledTime}
                    onChange={(e) => handleChange('scheduledTime', e.target.value)}
                    min={getMinDateTime()}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                    required
                />
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
                {submitting ? (
                    <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating...
                    </>
                ) : (
                    <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Create Schedule
                    </>
                )}
            </button>
        </form>
    );
}