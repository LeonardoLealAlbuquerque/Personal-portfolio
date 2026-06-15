"use client";

import { TypeAnimation } from "react-type-animation";

export function TypingLoop() {
    return (
        <h3 className="text-[2.6rem] font-bold text-transparent [-webkit-text-stroke:0.7px_var(--main-color)]">
            Desenvolvedor{" "}
            <TypeAnimation
                sequence={[
                    "Frontend", 1500,
                    "", 500,
                    "Backend", 1500,
                    "", 500,
                    "FullStack", 1500,
                    "", 500,
                ]}
                speed={50}
                repeat={Infinity}
            />
        </h3>
    );
}