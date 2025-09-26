import icon from "../assets/CloudMap Logo - Wordmark Style, Blue and White.png";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full flex items-center bg-gray-800 text-white p-4 shadow-md">

            <img src={icon} alt="logo" className="w-16 h-16 mr-3" />


            <div className="flex flex-col">
                <span className="text-lg font-semibold">Cloud Map</span>

            </div>
        </header>
    );
}
