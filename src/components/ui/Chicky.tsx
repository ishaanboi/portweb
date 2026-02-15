"use client";
import React from 'react';
import './Chicky.css';
import { cn } from '@/lib/utils';

interface CubeProps {
    className?: string; // For transform positioning
    color: string;
    w: number;
    h: number;
    d: number;
    x?: number;
    y?: number;
    z?: number;
    customTransform?: string; // If complex transform needed
}

const Cube: React.FC<CubeProps> = ({ className, color, w, h, d, x = 0, y = 0, z = 0, customTransform }) => {
    // Styles for faces based on SCSS mixin logic
    // front: width: $width; height: $height; transform: translateZ($depth);
    // rear: width: $width; height: $height; position: absolute;
    // top: width: $width; height: $depth; transform: rotateX(90deg); transform-origin: top left;
    // bottom: width: $width; height: $depth; transform: translateY($height) rotateX(90deg); transform-origin: top left;
    // left: width: $depth; height: $height; transform: rotateY(-90deg); transform-origin: top left;
    // right: width: $depth; height: $height; transform: translateX($width) rotateY(-90deg); transform-origin: top left;

    const transformStyle = customTransform ? { transform: customTransform } : { transform: `translate3d(${x}rem, ${y}rem, ${z}rem)` };

    return (
        <div className={cn("cube", className)} style={transformStyle}>
            <div className="face front" style={{ width: `${w}rem`, height: `${h}rem`, transform: `translateZ(${d}rem)`, backgroundColor: color }} />
            <div className="face rear" style={{ width: `${w}rem`, height: `${h}rem`, backgroundColor: color, filter: 'brightness(0.9)' }} />
            <div className="face top" style={{ width: `${w}rem`, height: `${d}rem`, transform: 'rotateX(90deg)', backgroundColor: color, filter: 'brightness(1.25)' }} />
            <div className="face bottom" style={{ width: `${w}rem`, height: `${d}rem`, transform: `translateY(${h}rem) rotateX(90deg)`, backgroundColor: color, filter: 'brightness(0.9)' }} />
            <div className="face left" style={{ width: `${d}rem`, height: `${h}rem`, transform: 'rotateY(-90deg)', backgroundColor: color, filter: 'brightness(1.15)' }} />
            <div className="face right" style={{ width: `${d}rem`, height: `${h}rem`, transform: `translateX(${w}rem) rotateY(-90deg)`, backgroundColor: color, filter: 'brightness(0.95)' }} />
        </div>
    );
};

// Main Chicky Component
const Chicky: React.FC = () => {
    const chickyColor = '#ffea03';
    const chickyColor2 = '#ffa303';
    const chickyColor3 = '#0f0f0f';

    return (
        <div className="chicky-container scale-[0.8] sm:scale-[1.0] md:scale-[1.2] translate-x-40"> {/* Righter */}
            <div className="chicky">
                <div className="head">
                    <Cube className="hair" color={chickyColor} w={1} h={2} d={1} customTransform="translate3d(-0.5rem, -4rem, 3rem)" />
                    <Cube className="top" color={chickyColor} w={5} h={1} d={3} customTransform="translate3d(-2.5rem, -2rem, 2rem)" />
                    <Cube className="top-middle" color={chickyColor} w={7} h={1} d={5} customTransform="translate3d(-3.5rem, -1rem, 1rem)" />

                    {/* Main body needs pseudo elements for eyes, handling manually via extra cubes or specialized cube? 
                        SCSS: .main .front::before/after { content: ""; black eyes... }
                        I'll just add two small black cubes for eyes to keep it simple or stick to CSS pseudos? 
                        Actually, Cube component doesn't support children easily for faces. 
                        I'll add the eyes as separate Cubes floating in front!
                        Eyes are 1rem x 2rem, 
                        Left eye: left 2rem, top 1rem (relative to 9x6 face).
                        Right eye: left 6rem, top 1rem.
                        Main body is at translateX(-4.5rem). Z is ?? Main is tranlateX... depth is 7rem.
                        Wait, SCSS says: .main .front is translatedZ(7rem). So eyes should be at Z=7.1rem?
                        Let's place them relative to head.
                        Main transform: translateX(-4.5rem).
                        Eyes are on the front face of Main.
                    */}
                    <div className="cube main" style={{ transform: 'translateX(-4.5rem)' }}>
                        {/* Re-implementing Cube manually for Main to add Eyes */}
                        <div className="face front" style={{ width: '9rem', height: '6rem', transform: 'translateZ(7rem)', backgroundColor: chickyColor }}>
                            <div className="eye left" style={{ position: 'absolute', top: '1rem', left: '2rem', width: '1rem', height: '2rem', backgroundColor: chickyColor3 }}></div>
                            <div className="eye right" style={{ position: 'absolute', top: '1rem', left: '6rem', width: '1rem', height: '2rem', backgroundColor: chickyColor3 }}></div>
                        </div>
                        <div className="face rear" style={{ width: '9rem', height: '6rem', backgroundColor: chickyColor, filter: 'brightness(0.9)' }} />
                        <div className="face top" style={{ width: '9rem', height: '7rem', transform: 'rotateX(90deg)', backgroundColor: chickyColor, filter: 'brightness(1.25)' }} />
                        <div className="face bottom" style={{ width: '9rem', height: '7rem', transform: 'translateY(6rem) rotateX(90deg)', backgroundColor: chickyColor, filter: 'brightness(0.9)' }} />
                        <div className="face left" style={{ width: '7rem', height: '6rem', transform: 'rotateY(-90deg)', backgroundColor: chickyColor, filter: 'brightness(1.15)' }} />
                        <div className="face right" style={{ width: '7rem', height: '6rem', transform: 'translateX(9rem) rotateY(-90deg)', backgroundColor: chickyColor, filter: 'brightness(0.95)' }} />
                    </div>

                    <Cube className="bottom" color={chickyColor} w={7} h={1} d={5} customTransform="translate3d(-3.5rem, 6rem, 1rem)" />

                    <Cube className="left wing base" color={chickyColor} w={1} h={2} d={1} customTransform="translate3d(-5.5rem, 3rem, 3rem)" />
                    <Cube className="left wing" color={chickyColor} w={1} h={1} d={1} customTransform="translate3d(-6.5rem, 3rem, 3rem)" />

                    <Cube className="right wing base" color={chickyColor} w={1} h={2} d={1} customTransform="translate3d(4.5rem, 3rem, 3rem)" />
                    <Cube className="right wing" color={chickyColor} w={1} h={1} d={1} customTransform="translate3d(5.5rem, 3rem, 3rem)" />

                    <Cube className="tail base" color={chickyColor} w={5} h={2} d={1} customTransform="translate3d(-2.5rem, 3rem, -1rem)" />
                    <Cube className="tail" color={chickyColor} w={3} h={1} d={1} customTransform="translate3d(-1.5rem, 3rem, -2rem)" />

                    <Cube className="top beak" color={chickyColor2} w={1} h={1} d={2} customTransform="translate3d(-0.5rem, 3rem, 7rem)" />
                    <Cube className="bottom beak" color={chickyColor2} w={1} h={1} d={1} customTransform="translate3d(-0.5rem, 4rem, 7rem)" />
                </div>

                <div className="feet">
                    <div className="left foot-group">
                        <Cube className="left leg" color={chickyColor2} w={1} h={1} d={1} customTransform="translate3d(-2.5rem, 7rem, 0.5rem)" />
                        <Cube className="left foot" color={chickyColor2} w={1} h={1} d={2} customTransform="translate3d(-2.5rem, 8rem, 0.5rem)" />
                    </div>
                    <div className="right foot-group">
                        <Cube className="right leg" color={chickyColor2} w={1} h={1} d={1} customTransform="translate3d(1.5rem, 7rem, 0.5rem)" />
                        <Cube className="right foot" color={chickyColor2} w={1} h={1} d={2} customTransform="translate3d(1.5rem, 8rem, 0.5rem)" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chicky;
