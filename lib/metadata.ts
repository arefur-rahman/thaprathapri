import { Metadata } from "next";

export function constructMetadata({
    title = "থাপড়াথাপড়ি",
    description = "An online platform to hire agent to attack and take your personal revenge. We just keep payment and our agents deliver some slap or kick to your targets. We don't do any murder or anything like that.",
    noIndex = false,
}: {
    title?: string;
    description?: string;
    noIndex?: boolean;
} = {}): Metadata {
    return {
        title: title.includes("থাপড়াথাপড়ি")
            ? title
            : `${title} | থাপড়াথাপড়ি`,
        description,
        icons: {
            icon: "/favicon.png",
        },
        ...(noIndex && {
            robots: {
                index: false,
                follow: false,
            },
        }),
    };
}
