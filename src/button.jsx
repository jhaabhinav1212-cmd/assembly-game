import { useState } from "react";

export default function Button(prop) {
    const [col,scol] = useState("white")
    function toggle() {
        if (prop.isHeld) return;
        prop.hold(prop.id);

        const isCorrect = prop.check(prop.value);

        if (isCorrect) {
            scol(prev => prop.changecolor(prop.id,"green"))
            prop.reveal(prop.value);
        } else {
            scol(prev => prop.changecolor(prop.id,"red"))
            prop.countvalue((prev) => prev + 1)
            prop.removeLife();
        }
    }

    return (
        <button
            className="hellothree"
            onClick={toggle}
            style={{ backgroundColor: prop.color}}
        >
            {prop.value}
        </button>
    );
}