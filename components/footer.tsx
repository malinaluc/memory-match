import {formatTime} from "../src/utils/utils";

type FooterProps = {
    time: number;
    finished: boolean;
    moves: number;
    onPlayAgain: () => void;
    best: { moves: number | null; time: string | null };
};

export default function Footer(props: FooterProps) {
    return (
        <footer className="mt-8">
            <div className="bg-slate-900 rounded-lg p-6 text-center text-slate-100">
                {!props.finished ? (
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div>Time: <span className="font-medium">{formatTime(props.time)}</span></div>
                        <div className="text-green-400">Best moves: <span>{props.best.moves ?? '-'}</span></div>
                        <div className="text-green-400">Best time: <span>{props.best.time ?? '-'}</span></div>
                    </div>
                ) : (
                    <div>
                        <p className="mb-4">Great job! You finished in {props.moves} moves
                            and {formatTime(props.time)} .</p>
                        <button
                            onClick={props.onPlayAgain}
                            className="px-4 py-2 rounded-md bg-green-400 text-white"
                        >
                            Play Again
                        </button>
                    </div>
                )}
            </div>
        </footer>
    );
};