import {useNavigate} from "react-router-dom";
import animationData from '../src/assets/lotties/hi-lottie.json';
import Lottie from "lottie-react";

export default function StartPage() {
    const navigate = useNavigate();

    const handleStart = () => {
        navigate('/game');
    };

    return (
        <div className="min-h-screen bg-slate-900 p-6 md:p-12 text-slate-200 flex items-start">
            <div className="max-w-4xl mx-auto w-full">
                <header className="flex flex-row justify-between items-center">
                    <h1 className="text-3xl font-semibold mt-5">Memory Match</h1>
                    <div className="w-25 h-25">
                        <Lottie
                            animationData={animationData}
                            loop={true}
                            autoplay={true}
                        />
                    </div>
                </header>
                <main
                    className="bg-slate-800 p-12 rounded-xl shadow-lg flex flex-col items-center justify-center min-h-[320px]">
                    <p className="text-slate-300 mb-6">Press start to begin matching pairs.</p>
                    <button
                        className="px-8 py-3 rounded-md bg-green-400 text-white font-medium shadow-md hover:bg-green-300"
                        onClick={handleStart}
                    >
                        Start
                    </button>
                </main>
            </div>
        </div>
    );
};