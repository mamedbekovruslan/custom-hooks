import { useState, useRef, useEffect, RefCallback } from 'react';

type UseHoverReturn = {
    hovered: boolean;
    ref: RefCallback<HTMLElement> | React.RefObject<HTMLElement>;
};

export const useHover = (): UseHoverReturn => {
    const [hovered, setHovered] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const node = ref.current;

        if (!node) return;

        const handleMouseEnter = () => setHovered(true);
        const handleMouseLeave = () => setHovered(false);

        node.addEventListener('mouseenter', handleMouseEnter);
        node.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            node.removeEventListener('mouseenter', handleMouseEnter);
            node.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return { hovered, ref };
};