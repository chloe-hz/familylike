import Link from "next/link";

export default function Page() {
    return (
        <main className="main-content">
            <section className="w-full px-6 py-14 md:py-20 bg-rose-50">
                <div className="mx-auto max-w-4xl">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-rose-900">
                        social affairs
                    </p>
                    <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        National/International
                    </p>
                    <h1 className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
                        Gutes tun ist gut. Gemeinsam mehr bewirken ist besser.
                    </h1>
                    <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Deine Unternehmung ist gesellschaftlich wertvoll, nachhaltig und zukunftsweisend, aber kaum bekannt?
                        </p>
                        <p>
                            Dir fehlen die erforderliche Aufmerksamkeit, wirtschaftliche Schlagkraft oder eine geeignete Umgebung, um deine Möglichkeiten voll zu entfalten?
                        </p>
                        <p>Oder bist du längst ein etablierter Leuchtturm im sozialdienstlichen Bereich?</p>
                        <p>Dann könntest du eines unserer Highlights werden.</p>
                        <p>
                            Bullerbü-Umgebung, generationsübergreifende Gemeinschaft und ein professionelles, wirtschaftlich wirksames Netzwerk inklusive.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-white">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Raus aus der Isolation. Rein ins Leben.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Kinderbetreuung, Bildung, Inklusion, Integration, Pflege, soziale Teilhabe und die Förderung individueller Fähigkeiten gehören mitten in unsere Gesellschaft.
                        </p>
                        <p>
                            Warum also nicht unmittelbar dort ansiedeln, wo Menschen ohnehin wohnen, leben und arbeiten?
                        </p>
                        <p>
                            Nicht als isolierte Einrichtungen, sondern als selbstverständliche und wertvolle Bestandteile einer funktionierenden Gemeinschaft.
                        </p>
                        <p>
                            Genau das verstehen wir unter Clanning – Ersatz für eine funktionierende Großfamilie.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-rose-950">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-white">
                        Gesellschaftlich wertvoll. Wirtschaftlich tragfähig.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-rose-50">
                        <p>
                            FamilyLike verbindet sozialdienstliche Unternehmungen mit den gesellschaftlichen, wirtschaftlichen und professionellen Möglichkeiten ländlicher Standorte.
                        </p>
                        <p>
                            Vorhandene Kompetenzen ergänzen sich. Neue Synergien entstehen. Gesellschaftliche Wirksamkeit und wirtschaftliche Tragfähigkeit stärken sich gegenseitig.
                        </p>
                        <p>
                            Ob etablierte Unternehmung oder zukunftsweisendes Konzept – entscheidend ist der Mehrwert für die Gemeinschaft.
                        </p>
                        <p>Träumst auch du von einem solchen Standort?</p>
                        <p>
                            Von einer Umgebung, in der deine Unternehmung nicht nur ihren eigenen Zweck erfüllt, sondern zugleich Bestandteil eines größeren gesellschaftlichen Ganzen wird?
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 text-center md:py-20 bg-rose-50">
                <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-700">
                    <p>Vielleicht passen wir ja zueinander.</p>
                    <p>Entdecke deine Möglichkeiten.</p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 bg-rose-900 hover:bg-rose-800 focus-visible:outline-rose-900"
                    >
                        Nimm gerne Kontakt zu uns auf.
                    </Link>
                </div>
            </section>
        </main>
    );
}