'use client'

import {useEffect} from "react";
import Link from "next/link";
import TopicPage from "@/components/TopicPage";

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
        <TopicPage
            theme="violet"
            title="INDIVIDUAL DEVELOPMENTS"
            intro={[
                "NATIONAL / INTERNATIONAL",
                "Wohnen. Leben. Arbeiten.",
                "Tourismus. Hospitality.",
                "Social. Health. Care.",
                "Nachhaltigkeit. Ökologie.",
                "Immer anders. Immer unique.",
                "Individuelle Entwicklungen innerhalb der Europäischen Union und der Türkei.",
                "Unterschiedlichste Aufgabenstellungen, unterschiedlichste Standorte, unterschiedlichste Herausforderungen.",
                "Keine Lösungen von der Stange.",
                "Alles aus unserer Feder.",
            ]}
            sections={[
                {
                    heading: "Wir denken rückwärts.",
                    paragraphs: [
                        "Und kommen dadurch weiter nach vorne.",
                        "Was wird tatsächlich gebraucht?",
                        "Wer sind die zukünftigen Nutzer?",
                        "Wer sind die geeigneten Betreiber?",
                        "Welche Erträge lassen sich nachhaltig erwirtschaften?",
                        "Erst daraus leiten wir ab, was entwickelt werden sollte und was es kosten darf.",
                        "Denn nicht der errichtete, sondern der sinnvoll genutzte und wirtschaftlich funktionierende Quadratmeter entscheidet über den langfristigen Erfolg einer Unternehmung.",
                        "Wir verbinden Nutzer, Betreiber und Investoren mit den erforderlichen Expertisen aus Architektur, Ingenieurwesen, Finanzierung, Ökologie und Nachhaltigkeit.",
                        "Von der ersten Idee bis zum dauerhaft funktionierenden Betrieb.",
                        "Seit Jahrzehnten unser berufliches Spektrum.",
                    ],
                },
                {
                    heading: "Gesellschaftlich wertvoll. Wirtschaftlich tragfähig.",
                    paragraphs: [
                        "Warum sollten gesellschaftlich wichtige Leistungen unbezahlbar werden?",
                        "Warum entwickeln wir nicht konsequent weiter, was andernorts längst besser, menschlicher und wirtschaftlicher funktioniert?",
                        "Wir wollen gesellschaftliche Herausforderungen nicht lediglich verwalten, sondern mit intelligenten Entwicklungen zu deren Lösung beitragen.",
                        "Ökonomische, ökologische und soziale Werthaltigkeit gehören für uns untrennbar zusammen.",
                        "Wirtschaftlicher Erfolg und gesellschaftliche Verantwortung müssen sich nicht ausschließen.",
                    ],
                },
                {
                    heading: "Out of the Box. Inside the Business.",
                    paragraphs: [
                        "Wir machen nur, was uns Spaß bringt, was wir für gesellschaftlich sinnvoll befinden und was sich als nachhaltig und wirtschaftlich tragfähig erweist.",
                        "Das ist unsere Motivation. Unser Antrieb.",
                        "Neu und anders.",
                        "Gesellschaftlich relevant.",
                        "Ökologisch verantwortungsvoll.",
                        "Ökonomisch durchdacht.",
                        "Und bei allem, was wir tun: Top Professional.",
                    ],
                },
            ]}
            closing={[
                "Du denkst ähnlich?",
                "Du suchst andere Wege?",
                "Du möchtest Außergewöhnliches verwirklichen?",
                "Vielleicht passen wir ja zueinander.",
                "Entdecke deine Möglichkeiten.",
                "Willkommen bei FamilyLike.",
            ]}
        >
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
        </TopicPage>
    );
}