import Link from "next/link";

export default function Page() {
    return (
        <main className="main-content">
            <section className="w-full px-6 py-14 md:py-20 bg-teal-50">
                <div className="mx-auto max-w-4xl">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-900">
                        Environmental
                    </p>
                    <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        National/International
                    </p>
                    <h1 className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
                        Nachhaltigkeit nicht nur propagieren. Nachhaltigkeit praktizieren.
                    </h1>
                    <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Deine Unternehmung ist nachhaltig und zukunftsweisend, aber kaum bekannt? Dir fehlt die nötige Schlagkraft?
                        </p>
                        <p>
                            Oder bist du längst ein etablierter Leuchtturm im Bereich ökologischer Nachhaltigkeit?
                        </p>
                        <p>
                            Dann hätten wir dich gerne als eines unserer Highlights an einem FamilyLike-Standort.
                        </p>
                        <p>
                            Bullerbü-Umgebung, generationsübergreifende Gemeinschaft und ein professionelles, wirtschaftlich wirksames Netzwerk inklusive.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-white">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        GREEN ENERGY
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>Hallo Bürgermeister!</p>
                        <p>Was könnte dein Dorf eigentlich alles?</p>
                        <p>
                            Du trägst als Bürgermeister, Ortsteilbürgermeister, Landrat, Nachhaltigkeitsbeauftragter oder innerhalb der kommunalen Verwaltung Verantwortung für die Entwicklung deiner Region?
                        </p>
                        <p>
                            Warum versorgen sich nicht längst ganze Dörfer gemeinschaftlich mit der Energie, die in ihrer unmittelbaren Umgebung erzeugt wird?
                        </p>
                        <p>
                            Windenergie, Photovoltaik, Biogasanlagen, intelligente Speicherlösungen, nachhaltige Wärmeversorgung und gemeinschaftliche Mobilität.
                        </p>
                        <p>Die Technologien sind vorhanden.</p>
                        <p>Die Expertisen sind vorhanden.</p>
                        <p>Die Energieerzeuger sind vorhanden.</p>
                        <p>Die Verbraucher sind vor Ort.</p>
                        <p>Was fehlt eigentlich noch?</p>
                        <p>
                            Vielleicht nur diejenigen, die all das sinnvoll miteinander verbinden und gemeinsam den Anfang machen.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-teal-950">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-white">
                        Aus vorhandenen Möglichkeiten werden neue Perspektiven.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-teal-50">
                        <p>
                            FamilyLike verbindet Energieerzeuger, Anlagenbetreiber, nachhaltige Unternehmungen, Liegenschaftseigentümer, Dorfgemeinschaften und kommunale Verantwortungsträger.
                        </p>
                        <p>
                            Dabei geht es nicht allein um einzelne Liegenschaften, sondern um die Entwicklung ganzer Dorflandschaften und ihrer Umgebung.
                        </p>
                        <p>
                            Vorhandene Ressourcen nutzen. Regionale Wertschöpfung stärken. Gemeinschaftliche Versorgung organisieren. Neue Lebensqualität schaffen.
                        </p>
                        <p>
                            Du möchtest solche Entwicklungen in deiner Gemeinde oder Deiner Region initiieren, dir fehlt aber das GEWUSST WIE?
                        </p>
                        <p>Dann lass uns miteinander sprechen.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Leuchttürme gehören nicht ins Museum.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>Sie sollen den Weg weisen.</p>
                        <p>
                            Wir müssen nicht neu erfinden, was andernorts längst erfolgreich funktioniert.
                        </p>
                        <p>Wir müssen es erkennen, miteinander verbinden und in die Fläche bringen.</p>
                        <p>Genau das macht FamilyLike.</p>
                        <p>Nicht irgendwann. Sondern jetzt.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 text-center md:py-20 bg-teal-50">
                <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-700">
                    <p>Was könnte aus deiner Unternehmung, deinem Dorf oder deiner Region werden?</p>
                    <p>Vielleicht passen wir ja zueinander.</p>
                    <p>Entdecke deine Möglichkeiten.</p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 bg-teal-900 hover:bg-teal-800 focus-visible:outline-teal-900"
                    >
                        Nimm gerne Kontakt zu uns auf.
                    </Link>
                </div>
            </section>
        </main>
    );
}