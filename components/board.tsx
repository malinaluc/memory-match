import Card from "./card";
import type {CardType} from "../src/types/card-types.ts";

type BoardProps = {
    cards: CardType[];
    onCardClick: (c: CardType) => void;
    disabled: boolean;
};

export default function Board(props: BoardProps) {
    return (
        <div className="grid grid-cols-4 gap-1">
            {props.cards.map((c) => (
                <div key={c.id} className="flex items-center justify-center">
                    <div className="w-full">
                        <Card card={c} onClick={props.onCardClick} disabled={props.disabled}/>
                    </div>
                </div>
            ))}
        </div>
    );
};