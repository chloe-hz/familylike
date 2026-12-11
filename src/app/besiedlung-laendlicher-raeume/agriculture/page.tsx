import Link from "next/link";

export default function Page() {
    return (
        <main className="main-content">
            <section className="w-full px-6 py-14 md:py-20 bg-amber-50">
                <div className="mx-auto max-w-4xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">
                        Ecological Agriculture
                    </p>
                    <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        National/International
                    </p>
                    <h1 className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
                        Ökologische Selbstversorgung ist kein Kinderspiel? Falsch gedacht!
                    </h1>
                    <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-700">
                        <p>Dir fehlt das GEWUSST WIE?</p>
                        <p>Und auch du hast von WWOOF.NET noch nie gehört?</p>
                        <p>Dann wird es höchste Zeit!</p>
                        <p>
                            Seit 1971 verbindet WWOOF Menschen weltweit über ökologische Landwirtschaft, gemeinschaftliches Arbeiten, gegenseitiges Lernen und kulturellen Austausch.
                        </p>
                        <p>
                            Ein wunderbares Prinzip, das erstaunlicherweise noch immer viel zu wenige Menschen erreicht hat.
                        </p>
                        <p>Entdecke WWOOF – Worldwide Opportunities on Organic Farms.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-white">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Was Menschen wirklich verbindet.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>Essen müssen wir alle.</p>
                        <p>
                            Warum also nicht eines unserer fundamentalsten Lebensbedürfnisse gemeinsam organisieren?
                        </p>
                        <p>
                            Gesunde Ernährung, ökologische Selbstversorgung und die gemeinschaftliche Erzeugung unserer Lebensmittel sind wesentliche Bestandteile einer funktionierenden FamilyLike-Gemeinschaft.
                        </p>
                        <p>
                            Was könnte schöner sein, als in einer Umgebung aufzuwachsen, in der Kinder ganz selbstverständlich erleben, woher ihre Lebensmittel kommen, wie sie wachsen und wie Menschen aus unterschiedlichen Generationen und Kulturen gemeinsam etwas erschaffen?
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-amber-950">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-white">
                        Vom Küchenfenster auf den Küchentisch.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-amber-50">
                        <p>
                            Vieles, was vor deinem Küchenfenster wachsen und gedeihen kann, könnte auch auf deinem Tisch landen.
                        </p>
                        <p>Frisch, gesund, ökologisch und ohne den Umweg über den Discounter.</p>
                        <p>30, 40 oder vielleicht sogar 50 Prozent unserer Lebensmittel selbst erzeugen?</p>
                        <p>Warum eigentlich nicht, wenn die Voraussetzungen dafür vorhanden sind?</p>
                        <p>
                            Du hast weder einen grünen Daumen noch die Zeit oder Lust, selbst Gemüse anzubauen?
                        </p>
                        <p>Macht nichts!</p>
                        <p>
                            In einer funktionierenden Gemeinschaft muss nicht jeder alles können und schon gar nicht alles selber machen.
                        </p>
                        <p>
                            Das Prinzip WWOOF und diejenigen Nachbarn, die es können und wollen, bilden die Grundlage unserer gemeinschaftlich organisierten Selbstversorgung.
                        </p>
                        <p>
                            Ob du selbst produzierst, dein Wissen weitergibst, mitarbeitest oder dich finanziell an der gemeinschaftlichen Versorgung beteiligst – du entscheidest, wie du dich einbringen möchtest.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-amber-50">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Warum nur im Urlaub erleben?
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Menschen reisen um die halbe Welt, um ökologische Landwirtschaft, gemeinschaftliches Leben und naturnahe Selbstversorgung zu erleben.
                        </p>
                        <p>
                            Warum sollte das nicht auch Bestandteil deiner alltäglichen Wohn-, Lebens- und Arbeitsumgebung sein?
                        </p>
                        <p>
                            Wir haben dieses Prinzip bereits in unserem eigenen Feldversuch von 2013 bis 2015 praktiziert und seine außergewöhnlichen gesellschaftlichen Qualitäten selbst erfahren.
                        </p>
                        <p>
                            Was andernorts ein besonderes Erlebnis ist, soll bei FamilyLike zum Alltag werden.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 text-center md:py-20 bg-amber-50">
                <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-700">
                    <p>Gesund. Ökologisch. Nachhaltig. Gemeinschaftlich.</p>
                    <p>Gemeinsam erzeugen. Gemeinsam genießen.</p>
                    <p>Vielleicht passen wir ja zueinander.</p>
                    <p>Entdecke deine Möglichkeiten.</p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 bg-amber-900 hover:bg-amber-800 focus-visible:outline-amber-900"
                    >
                        Nimm gerne Kontakt zu uns auf.
                    </Link>
                </div>
            </section>
        </main>
    );
}