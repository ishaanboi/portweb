"use client";

import { motion } from "framer-motion";
import { styles } from "@/styles";
import { SectionWrapper } from "@/hoc";
import { textVariant } from "@/utils/motion";
import KeyboardCanvas from "./canvas/Keyboard";

const Tech = () => {
    return (
        <div className='flex flex-col flex-wrap justify-center gap-10 min-h-[600px] relative w-full'>
            <motion.div variants={textVariant()} className="absolute top-0 left-0 z-10 w-full text-center">
                <p className={styles.sectionSubText}>My tools</p>
                <h2 className={styles.sectionHeadText}>Tech Stack.</h2>
            </motion.div>

            <div className='w-full h-[500px] relative z-0 mt-20'>
                <KeyboardCanvas />
            </div>
        </div>
    );
};

export default SectionWrapper(Tech, "tech");
