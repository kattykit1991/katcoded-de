// Freigegebene About-Texte, in Lesereihenfolge der sechs Kapitel.
import type { aboutImages } from "@/lib/images";

type AboutCard = { title: string; text: string; href?: string };
type CrewMember = { image: keyof typeof aboutImages; alt: string; name: string; role: string; text: string; quote: string };

export const journey = [
  "Computer haben mich schon immer fasziniert. Programmieren allerdings nicht unbedingt.",
  "2007 begann ich eine schulische Ausbildung zur IT-Assistentin und sammelte erste Erfahrungen mit C++, HTML und Datenbanken. Meine damalige Begeisterung fürs Programmieren hielt sich allerdings ziemlich in Grenzen. Sagen wir einfach: Code und ich waren noch keine besten Freunde.",
  "Mein beruflicher Weg führte mich anschließend in eine völlig andere Richtung. Erst viele Jahre später kehrte ich beruflich zur IT zurück und arbeitete in einem Geschäft, in dem ich Computer zusammenbaute.",
  "Mein damaliger Chef gab mir einen kleinen, aber entscheidenden Denkanstoß: Ich sollte mich doch einmal mit KI-Agenten beschäftigen.",
  "Aus Neugier wurde Interesse, aus Interesse wurde Begeisterung, und plötzlich entdeckte ich, wie viel Spaß mir das Programmieren tatsächlich macht.",
  "2026 begann ich meine Weiterbildung im Bereich Software Engineering an der WBS Coding School. Seitdem lerne, experimentiere und entwickle ich mit einer Begeisterung, die mein früheres Ich vermutlich ziemlich überrascht hätte.",
  "Heute ist Softwareentwicklung für mich nicht nur eine neue berufliche Perspektive, sondern auch eine weitere Möglichkeit, meine Kreativität auszuleben und meine eigenen Ideen Wirklichkeit werden zu lassen."
];

export const learning = [
  "✨ My little world of Software Engineering",
  "Ob im Frontend, im Backend, mit Datenbanken oder in der Anwendungsentwicklung: Ich liebe es, unterschiedliche Technologien auszuprobieren und herauszufinden, was sich damit erschaffen lässt. Statt mich frühzeitig auf eine bestimmte Richtung festzulegen, möchte ich die verschiedenen Bereiche der Softwareentwicklung kennenlernen und miteinander verbinden."
];

export const learningCards: AboutCard[] = [
  {
    title: "💜 Was mir besonders Spaß macht",
    text: "Neue Technologien entdecken, experimentieren, Zusammenhänge verstehen, eigene Anwendungen entwickeln und aus einer Idee etwas tatsächlich Funktionierendes machen."
  },
  {
    title: "🌱 Was ich an meiner Arbeitsweise schätze",
    text: "Eigenverantwortliches Arbeiten, kreative Freiheit, verständliche Projektstrukturen und klare Absprachen bei gemeinsamer Entwicklung."
  },
  {
    title: "🐉 Was ich gerne delegiere",
    text: "Die technische Umsetzung aufwendiger Stylings und das Schreiben automatisierter Tests. Dafür arbeite ich gerne mit Coding Agents zusammen."
  }
];

export const qualityNote = "Plöpp, unser Quality Assurance Department, hat einiges zu tun.";

export const ownProjects = [
  "Am meisten Spaß macht mir Softwareentwicklung, wenn aus einer Idee etwas entsteht, das ich tatsächlich benutzen kann.",
  "Mein persönliches Portfolio KATCODED.DE ist eines der Projekte, auf die ich besonders stolz bin. Es ist nicht nur meine erste eigene Developer-Website, sondern auch ein Stück meiner Persönlichkeit und ein sichtbares Ergebnis meiner bisherigen Lernreise.",
  "Mit kat-create und meinem Markdown Toolkit KAT · DEV TOOLS habe ich außerdem begonnen, meine eigenen Werkzeuge für den Entwickleralltag zu gestalten. Statt mich ausschließlich an bestehende Arbeitsabläufe anzupassen, experimentiere ich gerne damit, Lösungen zu entwickeln, die zu meiner persönlichen Arbeitsweise passen.",
  "Dabei gehört für mich auch dazu, zu erkennen, wann ich etwas selbst lösen kann und wann es sinnvoll ist, Unterstützung hinzuzuziehen. Die Zusammenarbeit mit KI ist für mich eine Ergänzung meiner eigenen Fähigkeiten und eine Möglichkeit, auch komplexere Ideen zu erkunden."
];

export const career = [
  "Wenn es um meine berufliche Zukunft geht, habe ich vor allem ein Problem: Es gibt einfach zu viele spannende Möglichkeiten!",
  "Besonders begeistern mich Game Design, Spieleentwicklung und die Entwicklung eigener Anwendungen. Ich möchte digitale Welten erschaffen, kreative Ideen in funktionierende Software verwandeln und Werkzeuge entwickeln, die Menschen in ihrem Alltag unterstützen.",
  "Gleichzeitig freue ich mich darauf, professionelle Softwareentwicklung in einem Unternehmen kennenzulernen. Mich interessiert, wie andere Entwicklerinnen und Entwickler arbeiten, wie bestehende Anwendungen aufgebaut sind und welche Erfahrungen ich aus der Arbeit an unterschiedlichen Produkten mitnehmen kann.",
  "Langfristig reizt mich auch die Möglichkeit, eigene Produkte unter KATCODED zu entwickeln und vielleicht eines Tages mit eigenen Anwendungen, Developer Tools und einem kleinen Indie Game Studio selbstständig zu arbeiten.",
  "Ob angestellte Softwareentwicklerin, Indie Game Developerin oder kreativer Software-Gremlin im eigenen Blankie Fort: Ich möchte neugierig bleiben, kontinuierlich dazulernen und Dinge erschaffen, hinter denen ich wirklich stehen kann.",
  "Meine Reise hat gerade erst begonnen. Ich freue mich darauf, herauszufinden, wohin sie mich führt."
];

export const developerIntro = [
  "✨ THE KATCODED PHILOSOPHY",
  "Chaos mit tragenden Wänden.",
  "Build things. See things. Understand things. Make the thing yours.",
  "Ich bin eine projektgetriebene, visuell orientierte Entwicklerin mit einer großen Portion Neugier, Kreativität und gelegentlich völlig eskalierenden Ideen.",
  "Ich lerne durch Bauen, denke in Möglichkeiten und entwickle am liebsten Dinge, die eine echte Bedeutung für mich haben. Dabei versuche ich nicht, mein kreatives Chaos vollständig zu beseitigen. Ich gebe ihm eine Struktur, in der es wachsen darf."
];

export const developerPrinciples: AboutCard[] = [
  {
    title: "Ich denke durch Bauen. – Build-to-Learn",
    text: "Am besten verstehe ich neue Technologien, wenn ich sie selbst ausprobiere. Bauen, ausprobieren, Fehler entdecken, verstehen und verbessern: So wird aus Theorie echtes Wissen."
  },
  {
    title: "Ich brauche greifbare Ergebnisse. – Make it tangible",
    text: "Ich liebe den Moment, in dem aus einzelnen Codezeilen etwas Sichtbares, Interaktives oder tatsächlich Benutzbares entsteht. Greifbare Ergebnisse motivieren mich und helfen mir, technische Zusammenhänge zu verstehen."
  },
  {
    title: "Technologie ist Werkzeug für Dinge™. – Technology follows the idea",
    text: "Meine Projekte beginnen selten mit einer bestimmten Programmiersprache. Sie beginnen mit einer Idee. Welche Technologie ich dafür brauche, finde ich auf dem Weg heraus."
  },
  {
    title: "Ownership macht aus Aufgaben Projekte. – Make it yours",
    text: "Wenn ich etwas selbst gestalten, Entscheidungen treffen und meine eigenen Ideen einbringen kann, entwickle ich eine besondere Begeisterung dafür. Klare Ziele und kreative Freiheit sind für mich eine wunderbare Kombination."
  },
  {
    title: "KAT CAVE MODE – Focus, creativity & cozy vibes",
    text: "Ich arbeite besonders gerne in längeren, ungestörten Fokusphasen. Auch bei gemeinsamer Entwicklung schätze ich klare Verantwortungsbereiche und die Möglichkeit, eigenständig an Lösungen zu arbeiten."
  },
  {
    title: "Klarheit schlägt Cleverness. – Future me should understand this",
    text: "Ich bevorzuge verständlichen Code, aussagekräftige Namen und intuitive Projektstrukturen. Eine gute Lösung sollte nicht nur funktionieren, sondern auch später noch nachvollziehbar sein."
  },
  {
    title: "Momentum zuerst, aber Chaos soll nicht gewinnen. – Embrace the chaotic side of life",
    text: "Ich liebe es, Ideen auszuprobieren und Projekte Schritt für Schritt wachsen zu lassen. Dabei helfen mir klare Grundstrukturen, kleine Meilensteine und ein Platz für spontane Brainblerps, ohne jedem davon sofort hinterherlaufen zu müssen."
  }
];

export const architecture = [
  "🏗️ Chaos mit tragenden Wänden.",
  "Meine Projekte dürfen kreativ, verspielt und ambitioniert sein. Ihre technische Struktur sollte dagegen möglichst verständlich bleiben.",
  "Ich möchte auch nach mehreren Wochen Pause ein Projekt öffnen und intuitiv verstehen können, wo etwas hingehört, wie die einzelnen Bestandteile zusammenarbeiten und warum bestimmte Entscheidungen getroffen wurden.",
  "„Eine gute Projektstruktur sollte mir zeigen, wo etwas hingehört, statt mich erst rätseln zu lassen, wo ich suchen muss.“",
  "Verständlichkeit vor unnötiger Abstraktion. Aussagekräftige Namen vor kryptischen Abkürzungen. Begründete Entscheidungen vor blind befolgten Konventionen."
];

export const developerMotto = [
  "👻 KATCODED PRODUCT DEVELOPMENT™",
  "Embrace the chaotic side of life.",
  "Powered by curiosity. Fueled by chaos. Held together by TypeScript and unreasonable enthusiasm."
];

export const productIntro = [
  "✨ FROM BRAINBLERP TO PRODUCT",
  "Software darf sich nach Menschen richten.",
  "Meine Produktideen entstehen aus Neugier, persönlichen Bedürfnissen und der Frage: Was wäre, wenn man das anders machen könnte?",
  "Ich möchte Anwendungen gestalten, die Menschen unterstützen, statt ihnen eine bestimmte Arbeitsweise aufzuzwingen. Software darf flexibel, intuitiv, persönlich und kreativ sein und trotzdem komplexe Aufgaben lösen."
];

export const productPrinciples: AboutCard[] = [
  {
    title: "Ein echter Nutzen",
    text: "Eine Anwendung sollte nicht einfach existieren, weil sie technisch machbar ist. Sie sollte ein Bedürfnis erfüllen, ein Problem lösen oder neue kreative Möglichkeiten eröffnen."
  },
  {
    title: "Intuition statt Bedienungsanleitung",
    text: "Ich möchte Anwendungen gestalten, deren Bedienung sich natürlich anfühlt. Menschen sollen ihre Energie in ihre eigentliche Arbeit investieren können, nicht in das Verstehen der Software."
  },
  {
    title: "Flexibilität statt Zwang",
    text: "Nicht jeder Mensch denkt, lernt oder arbeitet gleich. Gute Software sollte unterschiedliche Arbeitsweisen ermöglichen, anstatt alle in dasselbe Schema zu pressen."
  },
  {
    title: "Das große Ganze",
    text: "Für mich besteht ein Produkt nicht einfach aus einer Sammlung funktionierender Features. Entscheidend ist, wie diese Funktionen zusammenspielen und welches Gesamterlebnis daraus entsteht."
  },
  {
    title: "Persönlichkeit ist kein Luxus",
    text: "Ästhetik, Atmosphäre und kleine liebevolle Details gehören für mich zur Benutzererfahrung. Funktionale Software darf gleichzeitig wunderschön sein."
  },
  {
    title: "Raum zum Wachsen",
    text: "Ein Produkt darf sich mit seinen Nutzern weiterentwickeln. Ich möchte Grundlagen schaffen, die neue Möglichkeiten eröffnen, statt sie von Anfang an einzuschränken."
  }
];

export const workingWithAI = [
  "Für mich beginnt Produktentwicklung lange vor der ersten Codezeile.",
  "Ich beschäftige mich mit bestehenden Lösungen, entdecke Möglichkeiten, sammle Anforderungen, entwickle Konzepte und überlege, wie sich eine Anwendung aus Sicht ihrer Nutzer anfühlen soll.",
  "Dabei arbeite ich auch mit KI und Coding Agents zusammen. Diese ermöglichen es mir, komplexe Produktvisionen zu erkunden und umzusetzen, die über meine derzeitigen eigenen Programmierkenntnisse hinausgehen.",
  "Mir ist wichtig, dabei transparent zwischen meiner eigenen Programmierarbeit und KI-gestützter technischer Umsetzung zu unterscheiden. Meine Produktideen, Anforderungen, gestalterischen Entscheidungen und die kritische Beurteilung der Ergebnisse sind eigenständige Bestandteile meiner kreativen Arbeit.",
  "KI erweitert meinen Werkzeugkasten. Sie ersetzt nicht meine Vision."
];

export const productExamples: AboutCard[] = [
  {
    title: "kat-create",
    text: "Mein persönliches CLI-Tool für einen unkomplizierten Projektstart mit vorbereiteten Ordnerstrukturen und meinen eigenen Entwicklungsvorlagen.",
    href: "https://github.com/kattykit1991/kat-create"
  },
  {
    title: "KATUARY",
    text: "Mein persönliches digitales Headquarters, das sich an meiner Arbeitsweise orientiert."
  },
  {
    title: "KAT · DEV TOOLS",
    text: "Eigene Werkzeuge für einen verständlichen, flexiblen und persönlichen Entwicklungsalltag.",
    href: "/dev-tools"
  }
];

export const productMotto = [
  "Structure without restriction.",
  "Creativity without limitations.",
  "Struktur, die Freiraum schafft. Nicht Freiraum, der durch Struktur verloren geht."
];

export const gameIntro = [
  "✨ KATCODED GAME STUDIOS",
  "Little studio. Big worlds.",
  "Creating worlds worth getting lost in.",
  "Ich möchte nicht einfach nur Spiele entwickeln. Ich möchte Welten erschaffen, in denen Menschen Abenteuer erleben, Geschichten entdecken, Freundschaften schließen und für eine Weile ganz woanders zuhause sein können.",
  "Welten, die Raum für große Heldentaten genauso wie für kleine, gemütliche Momente lassen. Welten, in denen jeder seine eigene Geschichte erleben kann.",
  "KATCODED Game Studios ist mein persönlicher Traum von unabhängiger Spieleentwicklung. Auf dieser kreativen Reise kommen Worldbuilding, Game Design, Kunst und Softwareentwicklung zusammen."
];

export const gamePrinciples: AboutCard[] = [
  {
    title: "Welten zum Eintauchen",
    text: "Ich möchte lebendige, glaubwürdige Welten erschaffen, die sich nicht bloß wie Kulissen anfühlen. Ihre Geschichte, Bewohner, Kulturen und Geheimnisse sollen zum Entdecken einladen."
  },
  {
    title: "Dein Abenteuer. Deine Geschichte.",
    text: "Nicht jeder Spieler muss dieselben Entscheidungen treffen, dieselben Menschen kennenlernen oder dieselben Geheimnisse entdecken. Unterschiedliche Wege dürfen gleichermaßen erfüllend sein."
  },
  {
    title: "Charaktere mit Persönlichkeit",
    text: "Figuren sollen mehr sein als Questgeber, Begleiter oder eine Sammlung von Kampfwerten. Ihre Überzeugungen, Fähigkeiten, Geschichten und Beziehungen sollen Bedeutung haben."
  },
  {
    title: "Zwischen Heldentaten und gemütlichen Abenden",
    text: "Ein großes Abenteuer darf auch Platz für einen ruhigen Abend bieten. Fürs Sammeln, Gestalten, Handwerken, Entdecken oder einfach das Genießen der Spielwelt."
  },
  {
    title: "Neugier soll sich auszahlen",
    text: "Ich liebe Spiele, in denen Aufmerksamkeit, Wissen und Entdeckergeist belohnt werden. Geheimnisse sollen neugierig machen, aber nicht zur versteckten Pflicht werden."
  },
  {
    title: "Herausforderung ohne Frustrationszwang",
    text: "Spiele dürfen anspruchsvoll sein. Herausforderungen sollen jedoch nachvollziehbar und fair bleiben und unterschiedliche Herangehensweisen ermöglichen."
  },
  {
    title: "Erinnerungen statt Prozentpunkte",
    text: "Ich möchte, dass Spieler sich an ihre Erlebnisse erinnern und nicht hauptsächlich daran, welche Aufgaben ihnen noch für die hundertprozentige Vervollständigung fehlen."
  }
];

export const gameQuote = "„Nicht jeder Spieler soll alles erleben. Aber jeder Spieler soll das Gefühl haben, eine vollständige Geschichte erlebt zu haben.“";

export const manifestoIntro = [
  "Created with passion. Built with respect.",
  "Ich entwickle Spiele, weil ich selbst Spiele liebe. Deshalb möchte ich Spiele erschaffen, die ich auch selbst gerne kaufen, besitzen und spielen würde."
];

export const manifesto: AboutCard[] = [
  {
    title: "Gekauft bedeutet gekauft",
    text: "Dauerhafte Nutzbarkeit statt widerrufbarer Spielerlaubnis."
  },
  {
    title: "Offline first",
    text: "Kein Onlinezwang für eigenständige Singleplayer-Erlebnisse."
  },
  {
    title: "Spielen statt Registrieren",
    text: "Keine unnötigen Pflichtkonten oder zusätzlichen Pflichtlauncher."
  },
  {
    title: "Spiele ohne Verfallsdatum",
    text: "Langfristige Spielbarkeit, auch nach dem Ende der aktiven Entwicklung."
  },
  {
    title: "Optionale Online-Funktionen",
    text: "Eine Bereicherung, keine Voraussetzung für das Offline-Spiel."
  },
  {
    title: "Faire Monetarisierung",
    text: "Transparente Preise und Erweiterungen mit echtem Mehrwert."
  },
  {
    title: "Versprechen haben Bedeutung",
    text: "Ehrliche Kommunikation über Pläne, Ideen und bestätigte Inhalte."
  },
  {
    title: "Respekt vor den Spielern",
    text: "Respekt vor ihrer Zeit, ihrem Geld und ihrer kreativen Freiheit."
  },
  {
    title: "Respekt vor meiner Kreativität",
    text: "Meine Herzensprojekte dürfen gemeinsam mit mir wachsen."
  }
];

export const manifestoEnd = "Kreativität, Fairness, Freiheit und Respekt sollen wichtiger bleiben als kurzfristiger Profit.";

export const inspirations: AboutCard[] = [
  {
    title: "Skyrim",
    text: "Erkundungsfreiheit, Abenteuer und Handwerk"
  },
  {
    title: "Suikoden",
    text: "Charakterrekrutierung, wachsende Gemeinschaften und klassisches JRPG-Gefühl"
  },
  {
    title: "Tales of Graces f",
    text: "Charakterentwicklung, Kampfarena und New Game Plus"
  },
  {
    title: "Baldur’s Gate & Fallout",
    text: "Eigene Spielfiguren und persönliche Abenteuer"
  },
  {
    title: "Diablo II",
    text: "Das Entdecken und Erkunden von Karten"
  },
  {
    title: "Pen & Paper",
    text: "Unterschiedliche Geschichten innerhalb derselben Welt"
  }
];

export const pulse = [
  "🌱 HERZENSPROJEKT IN KONZEPTION",
  "Pulse of Athera: Ein Abenteuer im EAvA-Universum.",
  "Ein geplantes Fantasy-RPG in einer selbst erschaffenen Welt, das emotionale Geschichten, freie Erkundung, charaktervolle Begegnungen und gemütliche Momente miteinander verbinden soll.",
  "Pulse of Athera vereint meine Leidenschaft für Fantasy, Worldbuilding, Game Design, Pixelart und Softwareentwicklung. Es ist mein langfristiges Herzensprojekt und eine Möglichkeit, all diese kreativen Bereiche zusammenzuführen.",
  "Fantasy RPG, Godot, Pixelart, Worldbuilding."
];

export const gameVision = [
  "KATCODED Game Studios steht für meinen Traum, eines Tages eigene Spiele unabhängig und mit kreativer Freiheit entwickeln zu können.",
  "Ich möchte Geschichten erzählen, Welten erschaffen und Spielerlebnisse gestalten, die Menschen etwas bedeuten. Dabei möchte ich mich nicht auf ein einziges Genre festlegen. Ob episches Fantasy-RPG, gemütliches Abenteuer oder kleines experimentelles Indie-Spiel: Jede Idee darf ihre eigene Form finden.",
  "Ich stehe noch am Anfang meiner Reise als Spieleentwicklerin. Ich lerne, experimentiere, zeichne, programmiere und entdecke Schritt für Schritt, wie aus meinen Vorstellungen tatsächlich spielbare Welten entstehen können.",
  "Meine Spiele dürfen Zeit brauchen. Meine Ideen dürfen wachsen. Und meine Leidenschaft soll dabei niemals verloren gehen."
];

export const gameMotto = [
  "Dream worlds. Build worlds. Live adventures.",
  "Created with passion. Built with respect."
];

export const hobbiesIntro = [
  "✨ BEYOND THE CODE",
  "There's a Gremlin behind the keyboard.",
  "Powered by creativity, cozy vibes & sweet treats.",
  "Auch außerhalb der Softwareentwicklung bin ich ein kreativer, neugieriger Mensch mit ungefähr tausend Interessen und einer bemerkenswerten Fähigkeit, aus kleinen Ideen große Projekte zu machen.",
  "Ich liebe es, Neues zu entdecken, Dinge zu erschaffen und mich in fantastischen Welten zu verlieren. Mein Gehirn hat selten nur einen Tab geöffnet, und irgendwie gehört genau das zu mir."
];

export const hobbies: AboutCard[] = [
  {
    title: "📚 The Worldbuilding Gremlin",
    text: "Fantasy-Welten erschaffen, Geschichten schreiben, Charaktere entwickeln und mit Pen & Paper und Rollenspielen fremde Welten zum Leben erwecken."
  },
  {
    title: "🎨 The Artsy Gremlin",
    text: "Zeichnen, Pixelart, Miniaturen bemalen und mit unterschiedlichen kreativen Techniken experimentieren. Es gibt immer etwas Neues auszuprobieren!"
  },
  {
    title: "🎮 The Gaming Gremlin",
    text: "Gemütliche Spiele, fantastische Abenteuer, Rollenspiele und kreative Sandbox-Welten. Besonders gerne verliere ich mich in Spielen, die mir Raum für eigene Ideen lassen."
  },
  {
    title: "🎧 The K-Pop Gremlin",
    text: "ATEEZ, xikers und Stray Kids gehören zu meinem musikalischen Universum. Der passende Soundtrack darf natürlich auch beim Entwickeln nicht fehlen."
  },
  {
    title: "🍬 The Cozy Gremlin",
    text: "Mein persönlicher Wohlfühlort? Ein gemütliches Blankie Fort, kreative Beschäftigungen, meine Ruhe und idealerweise etwas Süßes zum Naschen."
  }
];

export const facts: AboutCard[] = [
  {
    title: "Natürlicher Lebensraum",
    text: "Blankie Fort"
  },
  {
    title: "Gremlin-Treibstoff",
    text: "🍬 Süßigkeiten"
  },
  {
    title: "Spezialfähigkeit",
    text: "Brainblerp Generation"
  },
  {
    title: "Natürliche Schwäche",
    text: "Neue Projektideen"
  },
  {
    title: "Bevorzugter Spielmodus",
    text: "Creative Chaos"
  },
  {
    title: "Scope Creep?",
    text: "Scope Appreciation™"
  }
];

export const creativity = [
  "Für mich sind meine verschiedenen Interessen keine voneinander getrennten Welten. Sie inspirieren sich gegenseitig.",
  "Aus meiner Begeisterung für Fantasy entstehen eigene Welten. Aus meinem Interesse an Spielen entstehen Ideen für Game Design. Aus meinen kreativen Hobbys entstehen Anforderungen an eigene Anwendungen. Und durch Softwareentwicklung entdecke ich immer neue Möglichkeiten, diese Ideen miteinander zu verbinden.",
  "KATCODED ist deshalb nicht nur meine Developer-Identität, sondern auch ein Ausdruck meiner Persönlichkeit.",
  "Neugierig. Kreativ. Ein bisschen chaotisch. Und immer bereit für den nächsten Brainblerp."
];

export const gremlinMotto = [
  "One Gremlin. Many hats. Infinite Blerpsis.",
  "EMBRACE THE CHAOTIC SIDE OF LIFE."
];

export const crewIntro = [
  "Small creatures. Big personalities. Questionable productivity.",
  "Hinter KATCODED steckt nicht nur ein kreativer Gremlin, sondern auch eine kleine Crew pixeliger Chaosbegleiterinnen. Jede von ihnen hat ihre eigene Persönlichkeit und ihren ganz eigenen Beitrag zum kreativen Chaos."
];

export const crew: CrewMember[] = [
  {
    image: "pixelkat",
    alt: "Pixelkat programmiert konzentriert an ihrem Laptop.",
    name: "Pixelkat",
    role: "Chief Brainblerp Officer",
    text: "Mein pixeliges Alter Ego und die Verkörperung meines kreativen Entwicklerchaos. Immer neugierig, voller Ideen und gelegentlich so tief im Hyperfokus versunken, dass die Außenwelt kurzzeitig nicht mehr existiert.",
    quote: "„OH! MIR IST NOCH WAS EINGEFALLEN!“"
  },
  {
    image: "ploepp",
    alt: "Die kleine Drachendame Plöpp sitzt am Laptop.",
    name: "Plöpp",
    role: "Senior Chaos Engineer & Quality Assurance",
    text: "Eine winzige, übermotivierte Drachendame mit einer großen Portion Selbstbewusstsein. Neugierig, frech und ein kleines bisschen tollpatschig. Zuständig für Qualitätssicherung und die gelegentlich notwendige Eindämmung kreativer Eskalationen.",
    quote: "„Das gehört NICHT zum Scope.“"
  },
  {
    image: "nibbs",
    alt: "Nibbs, das flauschige Schnabeltier.",
    name: "Nibbs",
    role: "Head of Unexpected Developments",
    text: "Ein rundliches, flauschiges Schnabeltier mit unerschöpflicher Neugier und einer verschmitzten Persönlichkeit. Wo Nibbs auftaucht, sind unerwartete Entwicklungen meistens nicht weit entfernt.",
    quote: "„Aber was passiert, wenn wir DAS ausprobieren?“"
  },
  {
    image: "floof",
    alt: "Floof sitzt auf einem Bücherstapel.",
    name: "Floof",
    role: "Head of Documentation & Naps",
    text: "Eine schwarze, flauschige Bibliothekskatze. Intelligent, gemütlich, aufmerksam und mit einer gesunden Portion Sass ausgestattet. Sie beobachtet das Chaos, kümmert sich um die Dokumentation und weiß, wann es Zeit für ein Nickerchen ist.",
    quote: "„Ist das auch ordentlich dokumentiert?“"
  }
];

export const crewEnd = [
  "Die Tiny Chaos Crew ist ein kleiner, liebevoller Bestandteil meiner Developer-Identität. Ihre Persönlichkeiten spiegeln unterschiedliche Facetten meiner kreativen Arbeitsweise wider: Neugier, Experimentierfreude, Qualitätsbewusstsein und das Bedürfnis nach gemütlichen Pausen.",
  "Sie erinnern mich daran, dass Softwareentwicklung nicht immer ernst und nüchtern sein muss. Auch zwischen Codezeilen, technischen Herausforderungen und Projektplänen darf Platz für Persönlichkeit, Fantasie und ein bisschen Unsinn bleiben."
];

export const crewMotto = [
  "Professionally unprofessional. Lovingly chaotic.",
  "Four tiny creatures. Infinite possibilities."
];
