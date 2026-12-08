import TopicPage from "@/components/TopicPage";

export default function Page() {
    return (
        <TopicPage
            theme="rose"
            eyebrow="GESELLSCHAFTLICHE VERANTWORTUNG LEBEN"
            title="Gutes tun ist gut. Gemeinsam mehr bewirken ist besser."
            intro={[
                "Deine Unternehmung ist gesellschaftlich wertvoll, nachhaltig und zukunftsweisend, aber kaum bekannt?",
                "Dir fehlen die erforderliche Aufmerksamkeit, wirtschaftliche Schlagkraft oder eine geeignete Umgebung, um deine Möglichkeiten voll zu entfalten?",
                "Oder bist du längst ein etablierter Leuchtturm im sozialdienstlichen Bereich?",
                "Dann könntest du eines unserer Highlights werden.",
                "Bullerbü-Umgebung, generationsübergreifende Gemeinschaft und ein professionelles, wirtschaftlich wirksames Netzwerk inklusive.",
            ]}
            sections={[
                {
                    heading: "Raus aus der Isolation. Rein ins Leben.",
                    paragraphs: [
                        "Kinderbetreuung, Bildung, Inklusion, Integration, Pflege, soziale Teilhabe und die Förderung individueller Fähigkeiten gehören mitten in unsere Gesellschaft.",
                        "Warum also nicht unmittelbar dort ansiedeln, wo Menschen ohnehin wohnen, leben und arbeiten?",
                        "Nicht als isolierte Einrichtungen, sondern als selbstverständliche und wertvolle Bestandteile einer funktionierenden Gemeinschaft.",
                        "Genau das verstehen wir unter Clanning – Ersatz für eine funktionierende Großfamilie.",
                    ],
                },
                {
                    heading: "Gesellschaftlich wertvoll. Wirtschaftlich tragfähig.",
                    paragraphs: [
                        "FamilyLike verbindet sozialdienstliche Unternehmungen mit den gesellschaftlichen, wirtschaftlichen und professionellen Möglichkeiten seiner Standorte.",
                        "Vorhandene Kompetenzen ergänzen sich. Neue Synergien entstehen. Gesellschaftliche Wirksamkeit und wirtschaftliche Tragfähigkeit können sich gegenseitig stärken.",
                        "Ob etablierte Unternehmung oder zukunftsweisendes Konzept – entscheidend ist der Mehrwert für die Gemeinschaft.",
                        "Träumst auch du von einem solchen Standort?",
                        "Von einer Umgebung, in der deine Unternehmung nicht nur ihren eigenen Zweck erfüllt, sondern zugleich Bestandteil eines größeren gesellschaftlichen Ganzen wird?",
                    ],
                },
            ]}
            closing={[
                "Vielleicht passen wir ja zueinander.",
                "Entdecke deine Möglichkeiten.",
            ]}
        />
    );
}