import {shuffleArray, uid} from "../src/utils/utils.ts";
import type {CardType} from "../src/types/card-types.ts";
import {useEffect, useRef, useState} from "react";
import Board from "./board.tsx";
import {useNavigate} from "react-router-dom";
import Footer from "./footer.tsx";
import Header from "./header.tsx";

const EMOJIS = ['🐶', '🐱', '🐰', '🦊', '🦁', '🐵', '🐻', '🐼'];
const BEST_KEY = 'memory_best';

function makeDeck(): CardType[] {
    const pairs = EMOJIS.slice(0, 8);
    const duplicated = pairs.flatMap((e) => [e, e]);
    const shuffled = shuffleArray(duplicated);
    return shuffled.map((emoji) => ({
        id: uid(),
        emoji,
        isFlipped: false,
        isMatched: false
    }));
}

export default function GamePage() {
    const navigate = useNavigate();

    const [cards, setCards] = useState<CardType[]>(() => makeDeck());
    const [first, setFirst] = useState<CardType | null>(null);
    const [second, setSecond] = useState<CardType | null>(null);
    const [disabled, setDisabled] = useState(false);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(0);
    const [timerOn, setTimerOn] = useState(false);
    const [finished, setFinished] = useState(false);
    const intervalRef = useRef<number | null>(null);
    const [best, setBest] = useState<{ moves: number | null; time: string | null }>(() => {
        try {
            const bestKey = localStorage.getItem(BEST_KEY);
            return bestKey ? JSON.parse(bestKey) : {moves: null, time: null};
        } catch {
            return {moves: null, time: null};
        }
    });

    useEffect(() => {
        if (timerOn) {
            intervalRef.current = window.setInterval(() => {
                setTime((t) => t + 1);
            }, 1000);
        }
        return () => {
            if (intervalRef.current) window.clearInterval(intervalRef.current);
        };
    }, [timerOn]);

    useEffect(() => {
        if (cards.length > 0 && cards.every((c) => c.isMatched)) {
            setTimerOn(false);
            setFinished(true);

            const finishedTime = `${Math.floor(time / 60).toString().padStart(2, '0')}:${(time % 60)
                .toString()
                .padStart(2, '0')}`;
            const prev = best;
            const shouldUpdate = prev.moves === null || moves < prev.moves || (moves === prev.moves && finishedTime < (prev.time ?? '99:99'));
            if (shouldUpdate) {
                const newBest = {moves, time: finishedTime};
                try {
                    localStorage.setItem(BEST_KEY, JSON.stringify(newBest));
                } catch {
                    return;
                }
                setBest(newBest);
            }
        }
    }, [cards]);

    const handleRestart = () => {
        setCards(makeDeck());
        setFirst(null);
        setSecond(null);
        setDisabled(false);
        setMoves(0);
        setTime(0);
        setTimerOn(false);
        setFinished(false);
        navigate('/');
    };

    const handleCardClick = (card: CardType) => {
        if (!timerOn) setTimerOn(true);
        if (disabled) return;
        if (card.isFlipped || card.isMatched) return;
        if (first && card.id === first.id) return;

        const flipped = {...card, isFlipped: true};
        setCards((prev) => prev.map((c) => (c.id === card.id ? flipped : c)));

        if (!first) {
            setFirst(flipped);
            return;
        }

        if (!second) {
            setSecond(flipped);
            setDisabled(true);
            setMoves((m) => m + 1);

            if (first.emoji === flipped.emoji) {
                setCards((prev) =>
                    prev.map((c) => (c.emoji === flipped.emoji ? {...c, isMatched: true, isFlipped: true} : c))
                );
                setTimeout(() => {
                    setFirst(null);
                    setSecond(null);
                    setDisabled(false);
                }, 400);
            } else {
                setTimeout(() => {
                    setCards((prev) =>
                        prev.map((c) => (c.id === first.id || c.id === flipped.id ? {...c, isFlipped: false} : c))
                    );
                    setFirst(null);
                    setSecond(null);
                    setDisabled(false);
                }, 700);
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 p-6 md:p-12 text-slate-200 flex items-start">
            <div className="max-w-4xl mx-auto w-full">
                <Header
                    onRestart={handleRestart}
                    moves={moves}
                    best={best}
                    showStats={true}
                />
                <main className="bg-slate-800 p-6 rounded-xl shadow-lg min-h-[320px]">
                    <Board
                        cards={cards}
                        onCardClick={handleCardClick}
                        disabled={disabled}
                    />
                    <Footer
                        time={time}
                        finished={finished}
                        moves={moves}
                        onPlayAgain={handleRestart}
                        best={best}
                    />
                </main>
            </div>
        </div>
    )
};