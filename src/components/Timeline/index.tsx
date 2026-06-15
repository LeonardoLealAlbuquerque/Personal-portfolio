import { MdWorkOutline } from "react-icons/md";
import { RiBriefcase4Line, RiGraduationCapLine } from "react-icons/ri";
import { TbBook } from "react-icons/tb";
import { SectionTitle } from "../SectionTitle";

enum titleEnum {
    FORMATING = "FORMAÇÃO",
    EXPERIENCE = "EXPERIÊNCIA"
}

type TimelineItem = {
    year: string;
    title: string;
    desc: string | string[];
};

type TimelineProps = {
    title: string;
    items: TimelineItem[];
};

export function Timeline({
    title,
    items,
}: TimelineProps) {
    return (
        <div>

            <SectionTitle
                title={title}
                icon={title === titleEnum.FORMATING ? <TbBook /> : <MdWorkOutline />}
            />
            <div className="relative">
                <div
                    className="
                    absolute left-4.5 top-0
                    -translate-x-1/2
                    h-full w-0.5
                    rounded-full
                    bg-[linear-gradient(to_bottom,transparent,rgba(0,212,255,1),transparent)]
                "
                />
                {items.map((item, i) => (
                    <div
                        key={i}
                        className="relative pl-16 mb-16"
                    >
                        <div
                            className="absolute left-1 top-20
                                w-7 h-7 rounded-full
                                bg-(--main-color)
                                flex items-center
                                justify-center
                                shadow-[0_0_5px_var(--main-color)]">
                            {
                                title === titleEnum.FORMATING
                                    ? <RiGraduationCapLine size={20} />
                                    : <RiBriefcase4Line size={20} />
                            }
                        </div>
                        <div>
                            <span className="font-bold text-xl">
                                {item.year}
                            </span>

                            <div
                                className="
                                    mt-3
                                    bg-secondary-color
                                    border-2 border-(--main-color)
                                    rounded-2xl
                                    p-6
                                    shadow-[0_0_12px_var(--main-color)]
                                    transition-all duration-300
                                    hover:-translate-y-1
                                "
                            >
                                <h3 className="font-bold text-lg mb-2">
                                    {item.title}
                                </h3>

                                {Array.isArray(item.desc) ? (
                                    <ul className="mt-3 space-y-2">
                                        {item.desc.map((text, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-2 text-[15px]"
                                            >
                                                <span className="mt-2 size-2 rounded-full bg-(--main-color) shrink-0" />

                                                {text}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="mt-3 leading-relaxed">
                                        {item.desc}
                                    </p>
                                )}
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}