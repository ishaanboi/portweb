"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { styles } from "@/styles";
import { navLinks } from "@/constants";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [active, setActive] = useState("");
    const [toggle, setToggle] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            if (scrollTop > 100) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                styles.paddingX,
                "w-full flex items-center py-5 fixed top-0 z-20 transition-all duration-300",
                scrolled ? "bg-primary shadow-lg" : "bg-transparent"
            )}
        >
            <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
                <Link
                    href='/'
                    className='flex items-center gap-2'
                    onClick={() => {
                        setActive("");
                        window.scrollTo(0, 0);
                    }}
                >
                    {/* Logo placeholder */}
                    <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-primary font-bold text-xl">
                        I
                    </div>
                    <p className='text-white text-[18px] font-bold cursor-pointer flex '>
                        Ishaan &nbsp;
                        <span className='sm:block hidden'> | Full Stack Dev</span>
                    </p>
                </Link>

                {/* Desktop Nav */}
                <ul className='list-none hidden sm:flex flex-row gap-10'>
                    {navLinks.map((nav) => (
                        <li
                            key={nav.id}
                            className={`${active === nav.title ? "text-white" : "text-secondary"
                                } hover:text-white text-[18px] font-medium cursor-pointer`}
                            onClick={() => setActive(nav.title)}
                        >
                            <a href={`#${nav.id}`}>{nav.title}</a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Nav */}
                <div className='sm:hidden flex flex-1 justify-end items-center'>
                    <div
                        className="w-[28px] h-[28px] object-contain cursor-pointer"
                        onClick={() => setToggle(!toggle)}
                    >
                        {toggle ? <X className="text-white" /> : <Menu className="text-white" />}
                    </div>

                    <div
                        className={`${!toggle ? "hidden" : "flex"
                            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl bg-black-100 border border-white/10`}
                    >
                        <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
                            {navLinks.map((nav) => (
                                <li
                                    key={nav.id}
                                    className={`font-poppins font-medium cursor-pointer text-[16px] ${active === nav.title ? "text-white" : "text-secondary"
                                        }`}
                                    onClick={() => {
                                        setToggle(!toggle);
                                        setActive(nav.title);
                                    }}
                                >
                                    <a href={`#${nav.id}`}>{nav.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
