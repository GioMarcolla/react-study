import { type FC } from "react";
import "./App.css";
import FormPerformanceFeature from "./Features/FormPerformanceFeature";

const App: FC = () => {
    return (
        <div
            className={`flex flex-col justify-center items-center p-4 w-full min-h-screen bg-slate-100`}
        >
            <nav className="bg-gray-50 shadow-lg mb-8 p-4 rounded-lg w-full font-bold text-center">
                <h1>Atomic Form Performance Study</h1>
            </nav>
            <div className="flex flex-col items-center px-[10%] w-full min-h-screen">
                <FormPerformanceFeature />
            </div>
        </div>
    );
};

export default App;
