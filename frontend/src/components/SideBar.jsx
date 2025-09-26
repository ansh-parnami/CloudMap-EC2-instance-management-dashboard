
import {Home, Server, BarChart2, Settings, CloudCheckIcon, Clock4Icon} from "lucide-react";

export default function Sidebar({ onSelect }) {
    return (
        <aside className="fixed top-24 left-0 h-full w-56 bg-gray-800 text-gray-200 p-4">
            <nav className="space-y-4">
                <button onClick={() => onSelect('overview')} className="w-full text-left flex items-center gap-2 hover:text-white">
                    <Home className="w-5 h-5" /> Dashboard
                </button>
                <button onClick={() => onSelect('instances')} className="w-full text-left flex items-center gap-2 hover:text-white">
                    <Server className="w-5 h-5" /> Instances
                </button>


                <button onClick={() => onSelect('ec2-control')} className="w-full text-left flex items-center gap-2 hover:text-white">
                    <CloudCheckIcon className="w-5 h-5" /> EC2 Controls
                </button>
                <button onClick={() => onSelect('scheduling')} className="w-full text-left flex items-center gap-2 hover:text-white">
                    <Clock4Icon className="w-5 h-5" /> Scheduling
                </button>
            </nav>
        </aside>
    );
}
