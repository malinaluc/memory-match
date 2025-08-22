type HeaderProps = {
    onRestart: () => void;
    moves: number;
    best: { moves: number | null; time: string | null };
    showStats?: boolean;
};

export default function Header(props: HeaderProps) {
    return (
        <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-slate-100">Memory Match</h1>

            {props.showStats ? (
                <div className="flex items-center gap-4">
                    <div className="text-slate-300 text-sm">
                        Moves: <span className="font-medium text-white">{props.moves}</span>
                    </div>
                    <div className="w-0.5 h-6 bg-slate-700"/>
                    <button
                        onClick={props.onRestart}
                        className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-500"
                    >
                        Restart
                    </button>
                </div>
            ) : (
                <div/>
            )}
        </header>
    );
}