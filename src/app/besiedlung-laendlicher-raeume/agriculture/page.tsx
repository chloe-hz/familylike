import TopicPage from "@/components/TopicPage";

export default function Page() {
    return (
        <TopicPage
            theme="amber"
            title="Ökologische Selbstversorgung ist kein Kinderspiel? Falsch gedacht!"
            intro={[
                "Dir fehlt das GEWUSST WIE?",
                "Und auch du hast von WWOOF.NET noch nie gehört?",
                "Dann wird es höchste Zeit!",
                "Seit 1971 verbindet WWOOF Menschen weltweit über ökologische Landwirtschaft, gemeinschaftliches Arbeiten, gegenseitiges Lernen und kulturellen Austausch.",
                "Ein wunderbares Prinzip, das erstaunlicherweise noch immer viel zu wenige Menschen kennen.",
                "Entdecke WWOOF – Worldwide Opportunities on Organic Farms.",
            ]}
            sections={[
                {
                    heading: "Was Menschen wirklich verbindet.",
                    paragraphs: [
                        "Essen müssen wir alle.",
                        "Warum also nicht eines unserer fundamentalsten Lebensbedürfnisse gemeinsam organisieren?",
                        "Gesunde Ernährung, ökologische Selbstversorgung und die gemeinschaftliche Erzeugung unserer Lebensmittel sind wesentliche Bestandteile einer funktionierenden FamilyLike-Gemeinschaft.",
                        "Was könnte schöner sein, als in einer Umgebung aufzuwachsen, in der Kinder ganz selbstverständlich erleben, woher ihre Lebensmittel kommen, wie sie wachsen und wie Menschen aus unterschiedlichen Generationen und Kulturen gemeinsam etwas erschaffen?",
                    ],
                },
                {
                    heading: "Vom Küchenfenster auf den Küchentisch.",
                    paragraphs: [
                        "Vieles, was vor deinem Küchenfenster wachsen und gedeihen kann, könnte auch auf deinem Tisch landen.",
                        "Frisch, gesund, ökologisch und ohne den Umweg über den Discounter.",
                        "30, 40 oder vielleicht sogar 50 Prozent unserer Lebensmittel selbst erzeugen?",
                        "Warum eigentlich nicht, wenn die Voraussetzungen dafür vorhanden sind?",
                        "Du hast weder einen grünen Daumen noch die Zeit oder Lust, selbst Gemüse anzubauen?",
                        "Macht nichts!",
                        "In einer funktionierenden Gemeinschaft muss nicht jeder alles können und schon gar nicht alles selber machen.",
                        "Das Prinzip WWOOF und diejenigen Nachbarn, die es können und wollen, bilden die Grundlage unserer gemeinschaftlich organisierten Selbstversorgung.",
                        "Ob du selbst produzierst, dein Wissen weitergibst, mitarbeitest oder dich finanziell an der gemeinschaftlichen Versorgung beteiligst – du entscheidest, wie du dich einbringen möchtest.",
                    ],
                },
                {
                    heading: "Warum nur im Urlaub erleben?",
                    paragraphs: [
                        "Menschen reisen um die halbe Welt, um ökologische Landwirtschaft, gemeinschaftliches Leben und naturnahe Selbstversorgung zu erleben.",
                        "Warum sollte das nicht auch Bestandteil deiner alltäglichen Wohn-, Lebens- und Arbeitsumgebung sein?",
                        "Wir haben dieses Prinzip bereits in unserem eigenen Feldversuch von 2013 bis 2015 praktiziert und seine außergewöhnlichen gesellschaftlichen Qualitäten selbst erfahren.",
                        "Was andernorts ein besonderes Erlebnis ist, soll bei FamilyLike zum Alltag werden.",
                    ],
                },
            ]}
            closing={[
                "Gesund. Ökologisch. Nachhaltig. Gemeinschaftlich.",
                "Gemeinsam wachsen. Gemeinsam genießen.",
                "Vielleicht passen wir ja zueinander.",
                "Entdecke deine Möglichkeiten.",
            ]}
        />
    );
}