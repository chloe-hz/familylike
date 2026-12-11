'use client'

import {useEffect} from "react";
import Link from "next/link";

export default function Page() {

    useEffect(() => {
        // No event listener wrapper needed here!
        const gallery = document.querySelector('.polaroid-gallery');

        // Safety check: Make sure the gallery exists in the DOM
        if (gallery) {
            const items = gallery.querySelectorAll('a');

            items.forEach((item, index) => {
                // Set the delay based on item position (0ms, 100ms, 200ms, etc.)
                const delay = index * 100;
                (item as HTMLElement).style.animationDelay = `${delay}ms`; // Added simple TS type casting for style
            });

            setTimeout(() => {
                gallery.classList.add('animate');
            }, 100);
        }
    }, []);

    return (
        <main className="main-content">
            <section className="w-full px-6 py-14 md:py-20 bg-violet-50">
                <div className="mx-auto max-w-4xl">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-900">
                        Real Estate
                    </p>
                    <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        National/International
                    </p>
                    <h1 className="text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
                        INDIVIDUAL DEVELOPMENTS
                    </h1>
                    <div className="mt-8 space-y-4 text-lg leading-relaxed text-neutral-700">
                        <p>NATIONAL / INTERNATIONAL</p>
                        <p>Wohnen. Leben. Arbeiten.</p>
                        <p>Tourismus. Hospitality.</p>
                        <p>Social. Health. Care.</p>
                        <p>Nachhaltigkeit. Ökologie.</p>
                        <p>Immer anders. Immer unique.</p>
                        <p>Individuelle Entwicklungen innerhalb der Europäischen Union und der Türkei.</p>
                        <p>
                            Unterschiedlichste Aufgabenstellungen, unterschiedlichste Standorte, unterschiedlichste Herausforderungen.
                        </p>
                        <p>Keine Lösungen von der Stange.</p>
                        <p>Alles aus unserer Feder.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-white">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Wir denken rückwärts.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>Und kommen dadurch weiter nach vorne.</p>
                        <p>Was wird tatsächlich gebraucht?</p>
                        <p>Wer sind die zukünftigen Nutzer?</p>
                        <p>Wer sind die geeigneten Betreiber?</p>
                        <p>Welche Erträge lassen sich nachhaltig erwirtschaften?</p>
                        <p>
                            Erst daraus leiten wir ab, was entwickelt werden sollte und was es kosten darf.
                        </p>
                        <p>
                            Denn nicht der errichtete, sondern der sinnvoll genutzte und wirtschaftlich funktionierende Quadratmeter entscheidet über den langfristigen Erfolg einer Unternehmung.
                        </p>
                        <p>
                            Wir verbinden Nutzer, Betreiber und Investoren mit den erforderlichen Expertisen aus Architektur, Ingenieurwesen, Finanzierung, Ökologie und Nachhaltigkeit.
                        </p>
                        <p>Von der ersten Idee bis zum dauerhaft funktionierenden Betrieb.</p>
                        <p>Seit Jahrzehnten unser berufliches Spektrum.</p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-violet-950">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-white">
                        Gesellschaftlich wertvoll. Wirtschaftlich tragfähig.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-violet-50">
                        <p>Warum sollten gesellschaftlich wichtige Leistungen unbezahlbar werden?</p>
                        <p>
                            Warum entwickeln wir nicht konsequent weiter, was andernorts längst besser, menschlicher und wirtschaftlicher funktioniert?
                        </p>
                        <p>
                            Wir wollen gesellschaftliche Herausforderungen nicht lediglich verwalten, sondern mit intelligenten Entwicklungen zu deren Lösung beitragen.
                        </p>
                        <p>
                            Ökonomische, ökologische und soziale Werthaltigkeit gehören für uns untrennbar zusammen.
                        </p>
                        <p>
                            Wirtschaftlicher Erfolg und gesellschaftliche Verantwortung müssen sich nicht ausschließen.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20 bg-violet-50">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold leading-tight sm:text-4xl text-neutral-900">
                        Out of the Box. Inside the Business.
                    </h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Wir machen nur, was uns Spaß bringt, was wir für gesellschaftlich sinnvoll befinden und was sich als nachhaltig und wirtschaftlich tragfähig erweist.
                        </p>
                        <p>Das ist unsere Motivation. Unser Antrieb.</p>
                        <p>Neu und anders.</p>
                        <p>Gesellschaftlich relevant.</p>
                        <p>Ökologisch verantwortungsvoll.</p>
                        <p>Ökonomisch durchdacht.</p>
                        <p>Und bei allem, was wir tun: Top Professional.</p>
                    </div>
                </div>
            </section>

            <section className="w-full bg-violet-950 px-6 py-14 md:py-20">
                <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Unsere Entwicklungen</h2>
                <div className="polaroid-gallery py-8">
                    {/*<Link href="#">*/}
                    {/*    <img src="/img/eschenhof-potential.jpg" alt="2.6.1" className="grayscale-100"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.1<br/>*/}
                    {/*        Tiny-House-Village-Solution*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="https://placehold.co/999x999" className="grayscale-100" alt="2.6.2 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.2<br/>*/}
                    {/*        Tiny-House-Showpark*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="/img/ecological-agriculture.jpg" className="grayscale-100" alt="2.6.3 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.3<br/>*/}
                    {/*        Container-Village-Solution<br/>*/}
                    {/*        Housing First*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="/img/Container-Village-Solution-High-End.png" className="grayscale-100" alt="2.6.4 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.4<br/>*/}
                    {/*        High End<br/>*/}
                    {/*        Wohnen/Arbeiten/Leben*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="https://placehold.co/999x999" className="grayscale-100" alt="2.6.5 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.5<br/>*/}
                    {/*        Tourismus-Fitness-Health-Social-Ecological-Environmental-Park*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="https://placehold.co/999x999" className="grayscale-100" alt="2.6.6 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.6<br/>*/}
                    {/*        Special CenterPark 6.0*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="https://placehold.co/999x999" className="grayscale-100" alt="2.6.7 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.7<br/>*/}
                    {/*        Wasserflächen Binnen*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="https://placehold.co/999x999" className="grayscale-100" alt="2.6.8 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.8<br/>*/}
                    {/*        Special Wasserflächen See*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    {/*<Link href="#">*/}
                    {/*    <img src="https://placehold.co/999x999" className="grayscale-100" alt="2.6.9 - Maritim"/>*/}
                    {/*    <p>*/}
                    {/*        2.6.9<br/>*/}
                    {/*        Special Container-Solutions Indoor*/}
                    {/*    </p>*/}
                    {/*</Link>*/}
                    <Link href="/besiedlung-laendlicher-raeume/estate/2-6-10/">
                        <img src="/img/schwimmbagger.png" alt="2.6.10 - Maritim"/>
                        <p>
                            2.6.10<br/>
                            Special
                            Kulturgut Maritim
                            Historisch
                            Management
                            Nachhaltigkeit
                            Kopie Werft Rotterdam für<br/>
                            1x OstseeRevier in DK<br/>
                            1x NordseeRevier in NI
                        </p>
                    </Link>
                </div>
            </section>

            <section className="w-full px-6 py-14 text-center md:py-20 bg-violet-50">
                <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-neutral-700">
                    <p>Du denkst ähnlich?</p>
                    <p>Du suchst andere Wege?</p>
                    <p>Du möchtest Außergewöhnliches verwirklichen?</p>
                    <p>Vielleicht passen wir ja zueinander.</p>
                    <p>Entdecke deine Möglichkeiten.</p>
                    <p>Willkommen bei FamilyLike.</p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex rounded-full px-7 py-3 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 bg-violet-900 hover:bg-violet-800 focus-visible:outline-violet-900"
                    >
                        Nimm gerne Kontakt zu uns auf.
                    </Link>
                </div>
            </section>
        </main>
    );
}