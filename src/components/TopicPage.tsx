import type {ReactNode} from "react";
import Link from "next/link";

const themes = {
    sky: {
        light: "bg-sky-50",
        accent: "text-sky-900",
        heroEyebrow: "text-sky-800",
        dark: "bg-sky-950",
        darkText: "text-sky-50",
        button: "bg-sky-900 hover:bg-sky-800 focus-visible:outline-sky-900",
    },
    amber: {
        light: "bg-amber-50",
        accent: "text-amber-900",
        heroEyebrow: "text-amber-800",
        dark: "bg-amber-950",
        darkText: "text-amber-50",
        button: "bg-amber-900 hover:bg-amber-800 focus-visible:outline-amber-900",
    },
    rose: {
        light: "bg-rose-50",
        accent: "text-rose-900",
        heroEyebrow: "text-rose-800",
        dark: "bg-rose-950",
        darkText: "text-rose-50",
        button: "bg-rose-900 hover:bg-rose-800 focus-visible:outline-rose-900",
    },
    teal: {
        light: "bg-teal-50",
        accent: "text-teal-900",
        heroEyebrow: "text-teal-800",
        dark: "bg-teal-950",
        darkText: "text-teal-50",
        button: "bg-teal-900 hover:bg-teal-800 focus-visible:outline-teal-900",
    },
    emerald: {
        light: "bg-emerald-50",
        accent: "text-emerald-900",
        heroEyebrow: "text-emerald-800",
        dark: "bg-emerald-950",
        darkText: "text-emerald-50",
        button: "bg-emerald-900 hover:bg-emerald-800 focus-visible:outline-emerald-900",
    },
    violet: {
        light: "bg-violet-50",
        accent: "text-violet-900",
        heroEyebrow: "text-violet-800",
        dark: "bg-violet-950",
        darkText: "text-violet-50",
        button: "bg-violet-900 hover:bg-violet-800 focus-visible:outline-violet-900",
    },
} as const;

type TopicPageProps = {
    theme: keyof typeof themes;
    eyebrow?: string;
    title: string;
    intro: string[];
    sections: {heading: string; paragraphs: string[]}[];
    closing: string[];
    layout?: "standard" | "featured";
    heroSubheading?: string;
    heroMedia?: ReactNode;
    introAccentIndex?: number;
    closingHeading?: string;
    closingHighlight?: string;
    children?: ReactNode;
};

export default function TopicPage({
                                    theme,
                                    eyebrow,
                                    title,
                                    intro,
                                    sections,
                                    closing,
                                    layout = "standard",
                                    heroSubheading,
                                    heroMedia,
                                    introAccentIndex,
                                    closingHeading,
                                    closingHighlight,
                                    children,
                                }: TopicPageProps) {
    const colors = themes[theme];

    if (layout === "featured") {
        return (
            <main className="main-content">
                <section className="grid w-full items-center gap-8 px-6 py-12 md:py-16 lg:grid-cols-2">
                    <div className="mx-auto max-w-2xl">
                        {eyebrow && (
                            <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${colors.heroEyebrow}`}>
                                {eyebrow}
                            </p>
                        )}
                        {heroSubheading && (
                            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                                {heroSubheading}
                            </p>
                        )}
                        <h1 className="mb-6 text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">{title}</h1>
                        <div className="space-y-4 text-lg text-neutral-700">
                            {intro.map((paragraph, index) => (
                                <p key={index} className={index === introAccentIndex ? `font-semibold ${colors.accent}` : undefined}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                    {heroMedia}
                </section>

                {children}

                <section className="w-full bg-stone-100 px-6 py-14 text-center md:py-20">
                    <div className="mx-auto max-w-3xl">
                        {closingHeading && (
                            <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{closingHeading}</h2>
                        )}
                        <div className="mt-6 text-lg leading-relaxed text-neutral-700">
                            {closing.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                        </div>
                        {closingHighlight && (
                            <p className={`mt-3 text-xl font-semibold ${colors.accent}`}>{closingHighlight}</p>
                        )}
                        <Link
                            href="/contact"
                            className={`mt-8 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${colors.button}`}
                        >
                            Nimm gerne Kontakt zu uns auf.
                        </Link>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="main-content">
            <section className={`w-full px-6 py-14 md:py-20 ${colors.light}`}>
                <div className="mx-auto max-w-4xl">
                    {eyebrow && (
                        <p className={`mb-4 text-sm font-semibold uppercase tracking-[0.2em] ${colors.accent}`}>
                            {eyebrow}
                        </p>
                    )}
                    <h1 className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">{title}</h1>
                    <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-700">
                        {intro.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    </div>
                </div>
            </section>

            {sections.map((section, index) => {
                const dark = index % 3 === 1;
                return (
                    <section
                        key={index}
                        className={`w-full px-6 py-14 md:py-20 ${dark ? colors.dark : index % 3 === 2 ? colors.light : "bg-white"}`}
                    >
                        <div className="mx-auto max-w-4xl">
                            <h2 className={`text-3xl font-bold leading-tight sm:text-4xl ${dark ? "text-white" : "text-neutral-900"}`}>
                                {section.heading}
                            </h2>
                            <div className={`mt-8 space-y-5 text-lg leading-relaxed ${dark ? colors.darkText : "text-neutral-700"}`}>
                                {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                            </div>
                        </div>
                    </section>
                );
            })}

            {children}

            <section className={`w-full px-6 py-14 text-center md:py-20 ${colors.light}`}>
                <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-700">
                    {closing.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    <Link
                        href="/contact"
                        className={`mt-6 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${colors.button}`}
                    >
                        Nimm gerne Kontakt zu uns auf.
                    </Link>
                </div>
            </section>
        </main>
    );
}