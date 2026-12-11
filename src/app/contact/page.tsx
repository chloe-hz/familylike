import Link from "next/link";

export default function Page() {
    return (
        <>
            <div className="main-content">
                <h1>Kontakt</h1>
                <div>
                    <p>Früher am Start als gedacht. Aber es gilt, ein faszinierendes Projekt zu sichern.</p>
                    <p>
                        Vorläufiger Empfänger: <a href="mailto:mate.matt@posteo.de">mate.matt@posteo.de</a><br/><br/>

                        Da geht nix verloren.<br/>
                        Da kümmert man sich.<br/>
                        Da bist du gut aufgehoben.<br/><br/>
                    </p>

                    <p>Earlier KickOff than expected. But it is important to secure a fascinating project.<br/>
                        Tentative recipient: <a href="mailto:mate.matt@posteo.de">mate.matt@posteo.de</a><br/><br/>

                        You don&apos;t get lost.<br/>
                        You are being taken care of.<br/>
                        You&apos;re in good hands.
                    </p>
                </div>
            </div>
        </>
    );
}