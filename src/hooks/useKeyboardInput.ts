import { useEffect, useState } from "react";

export const useKeyboardInput = () => {
    const [input, setInput] = useState({ forward: false, backward: false, left: false, right: false });

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            switch (e.key.toLowerCase()) {
                case 'w': setInput(i => ({ ...i, forward: true })); break;
                case 's': setInput(i => ({ ...i, backward: true })); break;
                case 'a': setInput(i => ({ ...i, left: true })); break;
                case 'd': setInput(i => ({ ...i, right: true })); break;
            }
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            switch (e.key.toLowerCase()) {
                case 'w': setInput(i => ({ ...i, forward: false })); break;
                case 's': setInput(i => ({ ...i, backward: false })); break;
                case 'a': setInput(i => ({ ...i, left: false })); break;
                case 'd': setInput(i => ({ ...i, right: false })); break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);
    return input;
};
