import type {CardType} from "../src/types/card-types";

type CardProps = {
    card: CardType;
    onClick: (c: CardType) => void;
    disabled: boolean;
};

export default function Card(props: CardProps) {
    const flipped = props.card.isFlipped || props.card.isMatched;

    return (
        <button
            type="button"
            aria-label={`card ${props.card.emoji}`}
            onClick={() => !props.disabled && props.onClick(props.card)}
            disabled={props.disabled}
            className="w-full focus:outline-none group [perspective:900px]"
        >
            <div className="mx-auto max-w-[170px] md:max-w-[190px] aspect-[3/1]">
                <div
                    className={[
                        '[transform-style:preserve-3d]',
                        '[will-change:transform]',
                        'relative w-full h-full transition-transform duration-500 ease-in-out',
                        flipped ? '[transform:rotateY(180deg)]' : 'transform-none',
                        'group-focus-visible:[box-shadow:0_0_0_4px_rgba(99,102,241,0.12)]',
                        'rounded-xl',
                    ].join(' ')}
                >
                    <div
                        className={[
                            '[backface-visibility:hidden]',
                            'absolute inset-0 flex items-center justify-center rounded-xl',
                            'bg-gradient-to-b from-slate-800 to-slate-900',
                            'ring-1 ring-slate-700/60 shadow-inner p-2',
                            '[transform:rotateY(180deg)]',
                        ].join(' ')}
                    >
                        <div className="flex items-center justify-center w-full h-full select-none">
                            <span className="text-lg md:text-xl lg:text-2xl leading-none">{props.card.emoji}</span>
                        </div>
                    </div>

                    <div
                        className={[
                            '[backface-visibility:hidden]',
                            'absolute inset-0 flex items-center justify-center rounded-xl',
                            'bg-gradient-to-b from-slate-900 to-slate-800',
                            'ring-1 ring-slate-700/50',
                            'shadow-sm',
                        ].join(' ')}
                    >
                        <div className="flex items-center justify-center w-full h-full select-none">
                            <span className="text-slate-400 text-base">?</span>
                        </div>
                    </div>
                </div>
            </div>
        </button>
    );
}