import type { SectionHeader } from "@/types/types";

const SectionHeader = ({ title, subTitle }: SectionHeader) => {
    return (
        <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-5xl font-bold text-slate-900 mb-4 font-heading">
                {title}
            </h2>
            {subTitle && subTitle.length > 0 && (
                <p className="text-slate-500 max-w-xl mx-auto italic">
                    {subTitle}
                </p>
            )}
        </div>
    );
};

export default SectionHeader;
