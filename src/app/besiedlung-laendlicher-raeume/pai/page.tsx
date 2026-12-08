import TopicPage from "@/components/TopicPage";

export default function Page() {
    return (
        <TopicPage
            theme="sky"
            title="Gesellschaftliche Verantwortung – mehr als ein Lippenbekenntnis?"
            intro={[
                "Du trägst aufgrund deiner beruflichen Position gesellschaftliche Verantwortung?",
                "Dein professionelles Zuhause sind Verwaltung, Finance, Real Estate, Politik, Wissenschaft, Universitäten, Architektur, Ingenieurwesen, Stiftungen, Institutionen, Wirtschaft oder Medien?",
                "Und du suchst zugleich nach einer geeigneten Plattform für Greenwashing erster Güte?",
                "Dann bist du bei uns genau richtig!",
                "Bitte registriere dich, damit wir dich auf unsere Blacklist befördern können.",
                "Alle anderen sind herzlich willkommen.",
            ]}
            sections={[
                {
                    heading: "Netzwerkteilnehmer gibt es genug.",
                    paragraphs: [
                        "Aber wer vernetzt sie eigentlich?",
                        "Wir wollen weniger Flächen versiegeln, vorhandene Bausubstanz sinnvoll nutzen, neue Wohn- und Lebensformen schaffen und unsere ländlichen Räume revitalisieren.",
                        "Die Expertisen sind vorhanden.",
                        "Die Ressourcen sind vorhanden.",
                        "Die Ideen sind vorhanden.",
                        "Auch das Kapital ist vorhanden.",
                        "Was hindert uns eigentlich daran, gemeinsam anzufangen?",
                    ],
                },
                {
                    heading: "Über den eigenen Tellerrand hinaus.",
                    paragraphs: [
                        "Was der eine nicht leisten kann, gehört möglicherweise zu den Kernkompetenzen des anderen.",
                        "Was dem einen an regionaler Präsenz fehlt, hat sich der andere über Generationen aufgebaut.",
                        "Was der eine erforscht oder politisch anstrebt, möchten andere längst verwirklichen.",
                        "Wir müssen nicht alles neu erfinden. Wir müssen endlich sinnvoll miteinander verbinden, was längst vorhanden ist.",
                        "Aus Netzwerkteilnehmern müssen aktive Netzwerker werden.",
                    ],
                },
                {
                    heading: "Vom Wollen zum Machen.",
                    paragraphs: [
                        "FamilyLike verbindet Kompetenzen, Ressourcen und Interessen über die Grenzen von Fachdisziplinen, Institutionen, Zuständigkeiten und traditionellen Geschäftsmodellen hinaus.",
                        "Wir animieren Menschen, ihre Möglichkeiten zu erkennen, selbst aktiv zu werden und ihre Vorhaben professionell begleitet zu verwirklichen.",
                        "Nicht noch ein Netzwerk auf dem Papier, sondern gelebte Vernetzung mit konkreten Ergebnissen.",
                        "Nicht irgendwann. Sondern jetzt.",
                    ],
                },
                {
                    heading: "Wissen. Können. Verantwortung.",
                    paragraphs: [
                        "Du möchtest deine Expertise, deine Erfahrungen und deine Netzwerke auch über deinen unmittelbaren Wirkungsbereich hinaus sinnvoll einbringen?",
                        "Nicht nur darüber sprechen, was gesellschaftlich wünschenswert wäre, sondern aktiv dazu beitragen, dass es Wirklichkeit wird?",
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