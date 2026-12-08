import ImageSlider from "@/components/ImageSlider";
import TopicPage from "@/components/TopicPage";

export default function Page() {
    return (
        <TopicPage
            theme="emerald"
            layout="featured"
            eyebrow="Revitalisierung im ländlichen Raum"
            heroSubheading="National/International"
            title="Mach was aus dir!"
            intro={[
                "Du bist ein ländlicher Standort aus der Landwirtschaft, der Pferdewirtschaft oder dem Gewerbe?",
                "Keine wirkliche Zukunftsperspektive? Keine gescheite Idee, was aus dir werden könnte?",
                "Mach dir keine Gedanken – darüber haben wir bereits nachgedacht.",
                "Vielleicht schlummern in dir Möglichkeiten, von denen du bislang nichts ahnst.",
                "Vielleicht gibt es aber auch schon Ideen, und du fragst dich, wie sie sich verwirklichen lassen.",
                "Entdecke deine Möglichkeiten.",
            ]}
            introAccentIndex={5}
            sections={[]}
            closingHeading="Neugierig geworden?"
            closing={[
                "Ob deine Möglichkeiten, deine Vorstellungen und unsere Konzepte zueinander passen, lässt sich gemeinsam herausfinden.",
            ]}
            closingHighlight="Vielleicht passen wir ja zueinander."
            heroMedia={(
                <div className="w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-xl">
                    <video
                        controls
                        playsInline
                        preload="metadata"
                        aria-label="Video zur Revitalisierung eines ländlichen Standorts"
                        className="block aspect-video w-full"
                    >
                        <source src="/vid/Meerkat_renovates_dilapidated_building.mp4" type="video/mp4" />
                        Dein Browser unterstützt dieses Videoformat nicht.
                    </video>
                </div>
            )}
        >

            <section className="w-full bg-stone-100 px-6 py-12 md:py-16">
                <div className="mx-auto max-w-6xl">
                    <div className="mx-auto mb-10 max-w-3xl text-center">
                        <h2 className="text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
                            Bist du heute nur DAS?
                        </h2>
                        <p className="mt-3 text-2xl font-semibold text-emerald-900 sm:text-3xl">
                            Oder könntest du auch DIESES sein?
                        </p>
                    </div>

                    <div className="grid grid-cols-1 justify-items-center gap-8 lg:grid-cols-2">
                        <figure className="w-full">
                            <ImageSlider
                                beforeImage="/img/bartels-vorher.png"
                                afterImage="/img/bartels-nachher.png"
                                beforeAlt="Standort vor der Revitalisierung"
                                afterAlt="Mögliche Entwicklung des Standorts"
                                sliderLabel="Vergleich Bartels vor und nach der Revitalisierung"
                            />
                        </figure>
                        <figure className="w-full">
                            <ImageSlider
                                beforeImage="/img/nebengebaeude-vorher.png"
                                afterImage="/img/nebengebaeude-nachher-tageslicht.png"
                                beforeAlt="Standort vor der Revitalisierung"
                                afterAlt="Mögliche Entwicklung des Standorts"
                                sliderLabel="Vergleich Nebengebäude vor und nach der Revitalisierung"
                            />
                        </figure>
                        <figure className="w-full">
                            <ImageSlider
                                beforeImage="/img/roust-vorher.png"
                                afterImage="/img/roust-nachher.png"
                                beforeAlt="Standort vor der Revitalisierung"
                                afterAlt="Mögliche Entwicklung des Standorts"
                                sliderLabel="Vergleich Roust vor und nach der Revitalisierung"
                            />
                        </figure>
                        <figure className="w-full">
                            <ImageSlider
                                beforeImage="/img/spot-vorher.jpg"
                                afterImage="/img/spot-nachher.png"
                                beforeAlt="Standort vor der Revitalisierung"
                                afterAlt="Mögliche Entwicklung des Standorts"
                                sliderLabel="Vergleich Spot vor und nach der Revitalisierung"
                            />
                        </figure>
                        <figure className="w-full">
                            <ImageSlider
                                beforeImage="/img/stalltrakt-vorher.png"
                                afterImage="/img/stalltrakt-nachher.png"
                                beforeAlt="Standort vor der Revitalisierung"
                                afterAlt="Mögliche Entwicklung des Standorts"
                                sliderLabel="Vergleich Stalltrakt vor und nach der Revitalisierung"
                            />
                        </figure>
                        <figure className="w-full">
                            <ImageSlider
                                beforeImage="/img/schuppen-vorher.jpg"
                                afterImage="/img/schuppen-nachher.jpg"
                                beforeAlt="Standort vor der Revitalisierung"
                                afterAlt="Mögliche Entwicklung des Standorts"
                                sliderLabel="Vergleich Schuppen vor und nach der Revitalisierung"
                            />
                        </figure>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 text-center md:py-20">
                <div className="mx-auto max-w-4xl">
                    <p className="text-3xl font-bold text-neutral-900 sm:text-4xl">Wohnen. Leben. Arbeiten.</p>
                    <p className="mt-3 text-2xl font-semibold text-emerald-900 sm:text-3xl">Gemeinsam statt einsam.</p>
                </div>
            </section>

            <section className="w-full bg-emerald-950 px-6 py-14 text-white md:py-20">
                <div className="mx-auto max-w-4xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">CLANNING</p>
                    <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                        Substitute for a Functioning Extended Family System
                    </h2>
                    <p className="mt-2 text-xl font-medium text-emerald-100">
                        Ersatz für eine funktionierende Großfamilie
                    </p>

                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-emerald-50">
                        <p>
                            Was uns über die Deformation der Gesellschaft und durch den Verlust funktionierender
                            Großfamilien fast flächendeckend abhandengekommen ist, lässt sich in zeitgemäßer Form neu
                            erschaffen.
                        </p>
                        <p>
                            FamilyLike schafft dafür die Voraussetzungen: selbstgewählte Gemeinschaften, in denen
                            Menschen aller Generationen in produktiver Geborgenheit wohnen, leben und arbeiten können.
                        </p>
                        <p>
                            Mein Zuhause. Mein Bullerbü. Meine Kita. Meine Ausbildungsumgebung. Mein Arbeitsplatz. Mein
                            Ort zur Verwirklichung eigener Ideen. Mein Zuhause auch im Alter.
                        </p>
                        <p>An unterschiedlichen Standorten im In- und Ausland.</p>
                        <p className="font-semibold text-white">
                            Mitgestaltbar. Mietbar. Pachtbar. Erwerbbar. Investierbar.
                        </p>
                    </div>
                </div>
            </section>

            <section className="w-full px-6 py-14 md:py-20">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Was ist anders?</h2>
                    <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                        <p>
                            Wir entwickeln nicht nur Immobilien, sondern dauerhaft funktionsfähige Lebensumgebungen.
                        </p>
                        <p>
                            Die dafür erforderlichen professionellen Expertisen bleiben über ein übergeordnetes Management
                            dauerhaft mit den Standorten verbunden.
                        </p>
                        <p>
                            Nicht das kurzfristige Einzelinteresse, sondern der langfristige gegenseitige Nutzen steht im
                            Mittelpunkt.
                        </p>
                    </div>
                </div>
            </section>

        </TopicPage>
    );
}