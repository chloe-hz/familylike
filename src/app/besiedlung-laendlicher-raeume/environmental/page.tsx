import TopicPage from "@/components/TopicPage";

export default function Page() {
    return (
        <TopicPage
            theme="teal"
            eyebrow="ÖKOLOGISCHE VERANTWORTUNG LEBEN"
            title="Nachhaltigkeit nicht nur propagieren. Nachhaltigkeit praktizieren."
            intro={[
                "Deine Unternehmung ist nachhaltig und zukunftsweisend, aber kaum bekannt? Dir fehlt die nötige Schlagkraft?",
                "Oder bist du längst ein etablierter Leuchtturm im Bereich ökologischer Nachhaltigkeit?",
                "Dann hätten wir dich gerne als eines unserer Highlights an einem FamilyLike-Standort.",
                "Bullerbü-Umgebung, generationsübergreifende Gemeinschaft und ein professionelles, wirtschaftlich wirksames Netzwerk inklusive.",
            ]}
            sections={[
                {
                    heading: "GREEN ENERGY",
                    paragraphs: [
                        "Hallo Bürgermeister!",
                        "Was könnte dein Dorf eigentlich alles?",
                        "Du trägst als Bürgermeister, Ortsteilbürgermeister, Landrat, Nachhaltigkeitsbeauftragter oder innerhalb der kommunalen Verwaltung Verantwortung für die Entwicklung deiner Region?",
                        "Warum versorgen sich nicht längst ganze Dörfer gemeinschaftlich mit der Energie, die in ihrer unmittelbaren Umgebung erzeugt wird?",
                        "Windenergie, Photovoltaik, Biogasanlagen, intelligente Speicherlösungen, nachhaltige Wärmeversorgung und gemeinschaftliche Mobilität.",
                        "Die Technologien sind vorhanden.",
                        "Die Expertisen sind vorhanden.",
                        "Die Energieerzeuger sind vorhanden.",
                        "Die Verbraucher sind vor Ort.",
                        "Was fehlt eigentlich noch?",
                        "Vielleicht nur diejenigen, die all das sinnvoll miteinander verbinden und gemeinsam den Anfang machen.",
                    ],
                },
                {
                    heading: "Aus vorhandenen Möglichkeiten werden neue Perspektiven.",
                    paragraphs: [
                        "FamilyLike verbindet Energieerzeuger, Anlagenbetreiber, nachhaltige Unternehmungen, Liegenschaftseigentümer, Dorfgemeinschaften und kommunale Verantwortungsträger.",
                        "Dabei geht es nicht allein um einzelne Liegenschaften, sondern um die Entwicklung ganzer Dörfer und ihrer Umgebung.",
                        "Vorhandene Ressourcen nutzen. Regionale Wertschöpfung stärken. Gemeinschaftliche Versorgung organisieren. Neue Lebensqualität schaffen.",
                        "Du möchtest solche Entwicklungen in deiner Gemeinde initiieren, dir fehlt aber das GEWUSST WIE?",
                        "Dann lass uns miteinander sprechen.",
                    ],
                },
                {
                    heading: "Leuchttürme gehören nicht ins Museum.",
                    paragraphs: [
                        "Sie sollen den Weg weisen.",
                        "Wir müssen nicht neu erfinden, was andernorts längst erfolgreich funktioniert.",
                        "Wir müssen es erkennen, miteinander verbinden und in die Fläche bringen.",
                        "Genau das macht FamilyLike.",
                        "Nicht irgendwann. Sondern jetzt.",
                    ],
                },
            ]}
            closing={[
                "Was könnte aus deiner Unternehmung, deinem Dorf oder deiner Gemeinde werden?",
                "Vielleicht passen wir ja zueinander.",
                "Entdecke deine Möglichkeiten.",
            ]}
        />
    );
}