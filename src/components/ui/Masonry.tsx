"use client";
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './Masonry.css';

const useMedia = (queries: string[], values: number[], defaultValue: number): number => {
    const [value, setValue] = useState(defaultValue);

    useEffect(() => {
        const mediaQueryLists = queries.map(q => window.matchMedia(q));
        const getValue = () => {
            const index = mediaQueryLists.findIndex(mql => mql.matches);
            return index !== -1 ? values[index] : defaultValue;
        };

        setValue(getValue);

        const handler = () => setValue(getValue);
        mediaQueryLists.forEach(mql => mql.addEventListener('change', handler));
        return () => mediaQueryLists.forEach(mql => mql.removeEventListener('change', handler));
    }, []);

    return value;
};

const useMeasure = <T extends HTMLElement>() => {
    const ref = useRef<T | null>(null);
    const [size, setSize] = useState({ width: 0, height: 0 });

    useLayoutEffect(() => {
        if (!ref.current) return;
        const ro = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setSize({ width, height });
        });
        ro.observe(ref.current);
        return () => ro.disconnect();
    }, []);

    return [ref, size] as const;
};

const preloadImages = async (urls: string[]): Promise<void> => {
    await Promise.all(
        urls.map(
            src =>
                new Promise<void>(resolve => {
                    const img = new Image();
                    img.src = src;
                    img.onload = () => resolve();
                    img.onerror = () => resolve();
                })
        )
    );
};

interface Item {
    id: string | number;
    img: string;
    name?: string;
    height: number;
    color?: string;
}

interface GridItem extends Item {
    x: number;
    y: number;
    w: number;
    h: number;
}

interface MasonryProps {
    items: Item[];
    ease?: string;
    duration?: number;
    stagger?: number;
    animateFrom?: 'bottom' | 'top' | 'left' | 'right' | 'center' | 'random';
    scaleOnHover?: boolean;
    hoverScale?: number;
    blurToFocus?: boolean;
    colorShiftOnHover?: boolean;
}

const Masonry: React.FC<MasonryProps> = ({
    items,
    ease = 'power3.out',
    duration = 0.6,
    stagger = 0.05,
    animateFrom = 'bottom',
    scaleOnHover = true,
    hoverScale = 1.05,
    blurToFocus = true,
    colorShiftOnHover = false
}) => {
    // Increased column count for denser, "premium" look
    const columns = useMedia(
        ['(min-width:1600px)', '(min-width:1200px)', '(min-width:800px)', '(min-width:500px)'],
        [5, 4, 3, 2],
        1
    );

    const [containerRef, { width }] = useMeasure<HTMLDivElement>();
    const [imagesReady, setImagesReady] = useState(false);

    useEffect(() => {
        preloadImages(items.map(i => i.img)).then(() => setImagesReady(true));
    }, [items]);

    const grid = useMemo<GridItem[]>(() => {
        if (!width) return [];

        const colHeights = new Array(columns).fill(0);
        const columnWidth = width / columns;
        const gap = 20;

        return items.map(child => {
            const col = colHeights.indexOf(Math.min(...colHeights));
            const x = columnWidth * col;
            const height = child.height;
            const y = colHeights[col];

            colHeights[col] += height + gap;

            return { ...child, x, y, w: columnWidth - gap, h: height };
        });
    }, [columns, items, width]);

    const hasMounted = useRef(false);

    useLayoutEffect(() => {
        if (!imagesReady || grid.length === 0) return;

        grid.forEach((item, index) => {
            const selector = `[data-key="${item.id}"]`;

            if (!hasMounted.current) {
                let initialProps = { opacity: 0, x: item.x, y: item.y + 100 };

                gsap.fromTo(
                    selector,
                    { ...initialProps, opacity: 0, width: item.w, height: item.h },
                    {
                        opacity: 1,
                        x: item.x,
                        y: item.y,
                        duration: 1,
                        ease: ease,
                        delay: index * stagger
                    }
                );
            } else {
                gsap.to(selector, {
                    x: item.x,
                    y: item.y,
                    width: item.w,
                    height: item.h,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            }
        });

        hasMounted.current = true;
    }, [grid, imagesReady, stagger, animateFrom, ease]);

    const handleMouseEnter = (e: React.MouseEvent) => {
        if (scaleOnHover) {
            gsap.to(e.currentTarget, { scale: hoverScale, duration: 0.3, zIndex: 10, ease: "power2.out" });
        }
    };

    const handleMouseLeave = (e: React.MouseEvent) => {
        if (scaleOnHover) {
            gsap.to(e.currentTarget, { scale: 1, duration: 0.3, zIndex: 1, ease: "power2.out" });
        }
    };

    const containerHeight = useMemo(() => {
        if (grid.length === 0) return 0;
        return Math.max(...grid.map(i => i.y + i.h)) + 50;
    }, [grid]);

    return (
        <div ref={containerRef} className="list relative w-full" style={{ height: containerHeight }}>
            {grid.map(item => {
                // Generate a subtle gradient based on brand color
                // If no color, default to a dark slate
                const color = item.color || '#334155';
                const backgroundStyle = {
                    background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`, // Very subtle tint
                    borderColor: `${color}30`, // Subtle border
                };

                return (
                    <div
                        key={item.id}
                        data-key={item.id}
                        className="item-wrapper absolute top-0 left-0 rounded-xl overflow-hidden cursor-pointer border border-white/10"
                        style={{ width: item.w, height: item.h, ...backgroundStyle }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>

                        <div className="relative w-full h-full p-6 flex flex-col justify-between">
                            {/* Large faded icon in background */}
                            <img
                                src={item.img}
                                alt=""
                                className="absolute -bottom-10 -right-10 w-48 h-48 opacity-[0.07] rotate-12 grayscale brightness-200"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                }}
                            />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4">
                                <div className="w-20 h-20 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-12 h-12 object-contain drop-shadow-lg"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.opacity = '0.3'; // Fade out broken image
                                            // Maybe show first letter as fallback?
                                            // For now just hide it slightly so it's not ugly broken icon
                                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIj48L2NpcmNsZT48bGluZSB4MT0iMTIiIHkxPSI4IiB4Mj0iMTIiIHkyPSIxMiI+PC9saW5lPjxsaW5lIHgxPSIxMiIgeTE9IjE2IiB4Mj0iMTIuMDEiIHkyPSIxNiI+PC9saW5lPjwvc3ZnPg=='; // Alert icon
                                            (e.target as HTMLImageElement).classList.add('invert');
                                        }}
                                    />
                                </div>
                                <span className="text-white font-semibold text-xl tracking-wide drop-shadow-md">{item.name}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Masonry;
