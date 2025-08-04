import { useState, useEffect } from 'react';

type ViewportSize = {
    width: number;
    height: number;
};

export function useViewportSize(): ViewportSize {
    const [size, setSize] = useState<ViewportSize>({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
    });

    function handleResize() {
        setSize({
            width: window.innerWidth,
            height: window.innerHeight,
        });
    }

    useEffect(() => {
        if (typeof window === 'undefined') return;

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return size;
}