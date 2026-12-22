"use client";

import { useEffect } from "react";

type Props = {
    message: string;
    onClose: () => void;
    duration?: number;
};

export default function Toast({ message, onClose, duration = 2000 }: Props) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div
            className="fixed bottom-10 left-1/2 z-50
                       -translate-x-1/2 rounded-lg
                       bg-black/80 px-6 py-3 text-sm text-white">
            {message}
        </div>
    );
}
