import Link from "next/link";

export default function Page() {
    return (
        <main className="main-content">
            <section className="w-full px-6 py-14 md:py-20 bg-sky-50">
                <div className="mx-auto max-w-4xl">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-900">
                        Professional Wissenschaft Politik Administativ Institutional Finance Wirtschaft
                    </p>
                    <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        National/International
                    </p>
                    <h1 className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
                        Gesellschaftliche Verantwortung – mehr als ein Lippenbekenntnis?
                    </h1>
                    <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-700">
                        <p>Du trägst aufgrund deiner beruflichen Position gesellschaftliche Verantwortung?</p>
                        <p>
                            Dein professionelles Zuhause sind Verwaltung, Finance, Real Estate, Politik, Wissenschaft, Universitäten, Architektur, Ingenieurwesen, Stiftungen, Institutionen, Wirtschaft oder Medien?
                        </p>
                        <p>
                            Und du suchst zugleich nach einer geeigneten Plattform für Greenwashing erster Güte?
                        </p>
                        <p>Dann bist du bei uns genau richtig!</p>
                        <p>Bitte registriere dich, damit wir dich auf unsere Blacklist befördern können.</p>
                        <p>Alle anderen sind herzlich willkommen.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-white">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Netzwerkteilnehmer gibt es genug.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>Aber wer vernetzt sie eigentlich?</p>
                        <p>
                            Wir wollen weniger Flächen versiegeln, vorhandene Bausubstanz sinnvoll nutzen, neue Wohn- und Lebensformen schaffen und unsere ländlichen Räume revitalisieren.
                        </p>
                        <p>Die Expertisen sind vorhanden.</p>
                        <p>Die Ressourcen sind vorhanden.</p>
                        <p>Die Ideen sind vorhanden.</p>
                        <p>Auch das Kapital ist vorhanden.</p>
                        <p>Was hindert uns eigentlich daran, gemeinsam anzufangen?</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-sky-950">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-white">
                        Über den eigenen Tellerrand hinaus.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-sky-50">
                        <p>
                            Was der eine nicht leisten kann, gehört möglicherweise zu den Kernkompetenzen des anderen.
                        </p>
                        <p>
                            Was dem einen an regionaler Präsenz fehlt, hat sich der andere über Generationen aufgebaut.
                        </p>
                        <p>
                            Was der eine erforscht oder politisch anstrebt, möchten andere längst verwirklichen.
                        </p>
                        <p>
                            Wir müssen nicht alles neu erfinden. Wir müssen endlich sinnvoll miteinander verbinden, was längst vorhanden ist.
                        </p>
                        <p>Aus Netzwerkteilnehmern müssen aktive Netzwerker werden.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-sky-50">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Vom Wollen zum Machen.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>
                            FamilyLike verbindet Kompetenzen, Ressourcen und Interessen über die Grenzen von Fachdisziplinen, Institutionen, Zuständigkeiten und traditionellen Geschäftsmodellen hinaus.
                        </p>
                        <p>
                            Wir animieren Menschen, ihre Möglichkeiten zu erkennen, selbst aktiv zu werden und ihre Vorhaben professionell begleitet zu verwirklichen.
                        </p>
                        <p>
                            Nicht noch ein Netzwerk auf dem Papier, sondern gelebte Vernetzung mit konkreten Ergebnissen.
                        </p>
                        <p>Nicht irgendwann. Sondern jetzt.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-white">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Wissen. Können. Verantwortung.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Du möchtest deine Expertise, deine Erfahrungen und deine Netzwerke auch über deinen unmittelbaren Wirkungsbereich hinaus sinnvoll einbringen?
                        </p>
                        <p>
                            Nicht nur darüber sprechen, was gesellschaftlich wünschenswert wäre, sondern aktiv dazu beitragen, dass es Wirklichkeit wird?
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 text-center md:py-20 bg-sky-50">
                <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-700">
                    <p>Vielleicht passen wir ja zueinander.</p>
                    <p>Entdecke deine Möglichkeiten.</p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 bg-sky-900 hover:bg-sky-800 focus-visible:outline-sky-900"
                    >
                        Nimm gerne Kontakt zu uns auf.
                    </Link>
                </div>
            </section>
        </main>
    );
}