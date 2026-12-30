import type { Locale, LocalizedFaq } from "@/lib/localized-catalog";

export type LocalizedPuPageCopy = {
  locale: Locale;
  seoTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  introduction: string;
  directAnswer: string;
  commercialHeading: string;
  commercialFacts: string[];
  capabilityHeading: string;
  capabilities: Array<{ title: string; text: string }>;
  processHeading: string;
  process: Array<{ title: string; text: string }>;
  checklistHeading: string;
  checklist: string[];
  examplesHeading: string;
  examples: Array<{ title: string; image: string; alt: string }>;
  faqHeading: string;
  faqs: LocalizedFaq[];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
};

export const localizedPuPages: Record<Locale, LocalizedPuPageCopy> = {
  es: {
    locale: "es",
    seoTitle: "Squishies personalizados de PU al por mayor | Fabricante",
    description:
      "Encargue squishies personalizados de espuma de PU con la forma de su mascota, personaje o producto. Desde 1000 unidades por forma y color. Solicite una cotización.",
    eyebrow: "FABRICACIÓN PARA MARCAS Y MAYORISTAS",
    title: "Squishies personalizados de PU con la forma de su diseño",
    introduction:
      "En LINHAO Toys fabricamos squishies de espuma de poliuretano (PU) a partir de su dibujo. Podemos reproducir la silueta de su mascota de marca, un personaje original o un alimento. El pedido mínimo es de 1000 unidades por forma y color.",
    directAnswer:
      "Para solicitar una cotización al por mayor, envíenos su diseño, las medidas, la cantidad por forma y color y el país de entrega. Cotizamos el molde y la muestra por separado según el diseño.",
    commercialHeading: "Pedido mínimo, costes y plazos de fabricación",
    commercialFacts: [
      "Pedido mínimo de 1000 unidades por forma y color.",
      "El tipo de molde y el coste de la muestra dependen de su diseño.",
      "Una vez revisados el diseño y la representación en 3D, preparar la muestra lleva entre 12 y 15 días.",
      "El envío de la muestra, la revisión del comprador y los cambios requieren tiempo adicional.",
      "La producción en serie suele tardar entre 25 y 30 días después de que apruebe la muestra.",
      "Calculamos por separado el coste y el plazo del transporte hasta su destino.",
    ],
    capabilityHeading: "¿Qué puede personalizar en un squishy?",
    capabilities: [
      {
        title: "Forma y tamaño",
        text: "Envíenos una vista frontal y otra lateral. Marque los detalles que definen la silueta, como las orejas de un personaje o los pliegues de un pan.",
      },
      {
        title: "Suavidad y recuperación",
        text: "Elija cómo debe sentirse la espuma al apretarla y con qué rapidez debe recuperar su forma. Compare ambas características en la muestra física.",
      },
      {
        title: "Colores y logotipo",
        text: "Indique qué rasgos deben ir en relieve y cuáles se pueden pintar o imprimir. Compruebe que el logotipo se lea bien en la superficie curva.",
      },
      {
        title: "Envase de marca propia",
        text: "Podemos estudiar bolsas individuales, cajas impresas, etiquetas y expositores. Envíenos las medidas disponibles en el punto de venta.",
      },
      {
        title: "Colecciones y surtidos",
        text: "Para una colección de varias figuras, detalle cuántas unidades necesita de cada forma y color y cómo quiere distribuirlas en cada expositor.",
      },
      {
        title: "Requisitos del mercado",
        text: "Indique el país de venta, la edad del público y los documentos que requiere su distribuidor. Revisaremos los requisitos para el artículo concreto.",
      },
    ],
    processHeading: "Del boceto a la producción en serie",
    process: [
      {
        title: "1. Envíe su diseño",
        text: "Comparta un dibujo o archivo 3D, las medidas, los colores y las cantidades. Revisaremos la forma y los detalles que debe reproducir el molde.",
      },
      {
        title: "2. Revise la propuesta en 3D",
        text: "Compruebe las proporciones y la posición del logotipo. Tras revisar el diseño en 3D, la preparación de la muestra tarda entre 12 y 15 días.",
      },
      {
        title: "3. Apruebe la muestra",
        text: "Le enviamos la muestra para que revise el tacto, la recuperación, el acabado y el envase. Reserve tiempo adicional para el envío, la aprobación y los posibles cambios.",
      },
      {
        title: "4. Confirme el pedido",
        text: "Tras la aprobación de la muestra, la producción en serie suele tardar entre 25 y 30 días. Confirmamos por separado los gastos de envío y el plazo de transporte.",
      },
    ],
    checklistHeading: "Qué incluir en su solicitud de cotización",
    checklist: [
      "Boceto, vistas del personaje o archivo 3D",
      "Medidas finales y detalles que deben conservarse",
      "Referencia de suavidad y vídeo de recuperación, si dispone de uno",
      "Colores, logotipo, detalles del rostro y aroma opcional",
      "Cantidad por forma y color, además del total",
      "Tipo de envase, etiqueta y expositor",
      "País, código postal y fecha de entrega deseada",
      "Edad prevista y documentación requerida",
    ],
    examplesHeading: "Ejemplos de squishies de PU para su colección",
    examples: [
      {
        title: "Figuras de frutas y animales",
        image: "/images/products/custom-pu-fruit-animal-figures/hero.png",
        alt: "figuras squishy PU personalizadas de frutas y animales",
      },
      {
        title: "Llaveros de animales de recuperación lenta",
        image: "/images/products/pu-slow-rise-animal-keychain/hero.png",
        alt: "llaveros squishy PU de animales con recuperación lenta",
      },
      {
        title: "Colección navideña de squishies de PU",
        image: "/images/products/christmas-pu-squishy-toy-assortment/hero.png",
        alt: "surtido de squishies PU con diseños navideños",
      },
    ],
    faqHeading: "Preguntas sobre pedidos de squishies personalizados",
    faqs: [
      {
        question: "¿Puedo pedir 1000 unidades de un modelo en dos colores?",
        answer:
          "El mínimo es de 1000 unidades por forma y color. Si quiere la misma figura en azul y en rojo, el pedido mínimo será de 2000 unidades, 1000 de cada color.",
      },
      {
        question: "¿Cuánto cuestan el molde y la muestra?",
        answer:
          "Cotizamos ambos conceptos por separado según la forma, el tamaño y el acabado. Envíenos las vistas de su diseño y las medidas para preparar el presupuesto.",
      },
      {
        question: "¿Pueden hacer un squishy con la forma de mi mascota de marca?",
        answer:
          "Sí. Envíenos un dibujo de frente y de perfil. Revisaremos el contorno, las partes más finas y la posición del logotipo antes de preparar la propuesta en 3D.",
      },
      {
        question: "¿Cuánto tarda la fabricación?",
        answer:
          "Tras revisar el diseño en 3D, necesitamos entre 12 y 15 días para preparar la muestra. Una vez aprobada, la producción suele tardar entre 25 y 30 días. Añada el tiempo de envío de la muestra, revisión, cambios y transporte del pedido. Los portes se cotizan aparte.",
      },
      {
        question: "¿Puedo elegir la velocidad de recuperación?",
        answer:
          "Sí. Muéstrenos en un vídeo cómo quiere que la figura recupere su forma al soltarla. La forma, el tamaño y la espuma influyen en el resultado. Compruébelo en la muestra física.",
      },
      {
        question: "¿Puedo vender los squishies con mi propia marca?",
        answer:
          "Podemos revisar el logotipo, el envase individual y el expositor para su tienda. Indique cuántas piezas quiere incluir en cada caja y dónde debe ir el código de barras.",
      },
    ],
    ctaTitle: "Solicite una cotización para su diseño",
    ctaText:
      "Envíenos un enlace al dibujo, las medidas, la cantidad por forma y color y el país de entrega. Si tiene una fecha de lanzamiento, indíquela también.",
    ctaLabel: "Solicitar cotización",
  },
  de: {
    locale: "de",
    seoTitle: "PU-Squishies nach eigenem Design für Marken und Handel",
    description:
      "LINHAO Toys fertigt PU-Squishies nach Ihrer Zeichnung. Ab 1.000 Stück je Form und Farbe. Fragen Sie Werkzeug, Muster und Verpackung für Ihr Motiv an.",
    eyebrow: "AUFTRAGSFERTIGUNG FÜR MARKEN UND HANDEL",
    title: "PU-Squishies nach Ihrer eigenen Vorlage",
    introduction:
      "Wir fertigen Squishies aus Polyurethanschaum (PU) in der Form Ihres Maskottchens, Ihrer Figur oder Ihres Produkts. Sie bestimmen die Größe, die Farben und das gewünschte Druckgefühl. Die Mindestbestellmenge beträgt 1.000 Stück je Form und Farbe.",
    directAnswer:
      "Schicken Sie uns Ihre Zeichnung, die Maße, die Stückzahl je Form und Farbe sowie das Lieferland. Die Kosten für das Formwerkzeug und das Muster kalkulieren wir für Ihren Entwurf und weisen sie getrennt aus.",
    commercialHeading: "Mindestmenge, Kosten und Lieferplanung",
    commercialFacts: [
      "Mindestbestellmenge von 1.000 Stück je Form und Farbe.",
      "Die Werkzeug- und Musterkosten richten sich nach Ihrem Entwurf.",
      "Nach Abstimmung der Zeichnung und der 3D-Ansicht dauert die Musterfertigung 12–15 Tage.",
      "Planen Sie für den Musterversand, Ihre Prüfung und mögliche Änderungen zusätzliche Zeit ein.",
      "Nach Ihrer Musterfreigabe dauert die Serienfertigung in der Regel 25–30 Tage.",
      "Frachtkosten und Transportdauer ermitteln wir separat für den Lieferort.",
    ],
    capabilityHeading: "Was können Sie individuell gestalten?",
    capabilities: [
      {
        title: "Form und Größe",
        text: "Zeigen Sie uns die Vorder- und Seitenansicht. Markieren Sie Details, an denen man die Figur erkennt, etwa die Ohren eines Maskottchens.",
      },
      {
        title: "Weichheit und Rückstellzeit",
        text: "Wie leicht soll sich der Schaum zusammendrücken lassen? Wie schnell soll er sich wieder ausdehnen? Prüfen Sie beides am Muster.",
      },
      {
        title: "Farben und Logo",
        text: "Legen Sie fest, welche Details wir mitformen, bemalen oder aufdrucken sollen. Prüfen Sie die Lesbarkeit Ihres Logos auf der gewölbten Fläche.",
      },
      {
        title: "Verpackung mit Ihrer Marke",
        text: "Für den Verkauf kommen Einzelbeutel, bedruckte Schachteln, Anhänger und Thekendisplays infrage. Nennen Sie uns die verfügbaren Regalmaße.",
      },
      {
        title: "Sortimente und Farbvarianten",
        text: "Geben Sie bei einer Sammelserie die Menge je Form und Farbe sowie die gewünschte Verteilung der Figuren pro Display an.",
      },
      {
        title: "Unterlagen für den Zielmarkt",
        text: "Teilen Sie uns mit, wo Sie den Artikel verkaufen möchten, für welche Altersgruppe er gedacht ist und welche Unterlagen Ihr Handelspartner verlangt.",
      },
    ],
    processHeading: "Von der Zeichnung zur Serie",
    process: [
      {
        title: "1. Vorlage senden",
        text: "Senden Sie uns eine Skizze oder 3D-Datei mit Maßen, Farben und Stückzahlen. Wir prüfen, welche Details sich mit dem Formwerkzeug umsetzen lassen.",
      },
      {
        title: "2. 3D-Ansicht prüfen",
        text: "Prüfen Sie die Proportionen und die Position des Logos. Sobald der Entwurf in 3D abgestimmt ist, dauert die Musterfertigung 12–15 Tage.",
      },
      {
        title: "3. Muster freigeben",
        text: "Wir schicken Ihnen das Muster zur Prüfung von Haptik, Rückstellzeit, Oberfläche und Verpackung. Versand, Freigabe und Änderungen brauchen zusätzliche Zeit.",
      },
      {
        title: "4. Serie fertigen",
        text: "Nach Ihrer Musterfreigabe dauert die Serienfertigung in der Regel 25–30 Tage. Frachtkosten und Transportdauer vereinbaren wir separat.",
      },
    ],
    checklistHeading: "Diese Angaben benötigen wir für Ihr Angebot",
    checklist: [
      "Skizze, Figurenansichten oder 3D-Datei",
      "Endmaße und besonders wichtige Formdetails",
      "Referenz für die Haptik und möglichst ein Video zum Rückstellverhalten",
      "Farben, Logo, Gesichtszüge und gegebenenfalls Duft",
      "Gesamtmenge und Stückzahl je Form und Farbe",
      "Verpackung, Etikett und Display",
      "Lieferland, Postleitzahl und gewünschter Liefertermin",
      "Altersgruppe und benötigte Unterlagen",
    ],
    examplesHeading: "Beispiele für PU-Squishies",
    examples: [
      {
        title: "Individuelle PU-Frucht- und Tierfiguren",
        image: "/images/products/custom-pu-fruit-animal-figures/hero.png",
        alt: "individuelle PU-Squishy-Figuren in Frucht- und Tierformen",
      },
      {
        title: "Slow-Rise-PU-Tieranhänger",
        image: "/images/products/pu-slow-rise-animal-keychain/hero.png",
        alt: "Slow-Rise-PU-Squishy-Tieranhänger",
      },
      {
        title: "Weihnachtliches PU-Squishy-Sortiment",
        image: "/images/products/christmas-pu-squishy-toy-assortment/hero.png",
        alt: "weihnachtliches PU-Squishy-Sortiment",
      },
    ],
    faqHeading: "Häufige Fragen zur Bestellung von PU-Squishies",
    faqs: [
      {
        question: "Kann ich 1.000 Stück auf zwei Farben verteilen?",
        answer:
          "Die Mindestmenge beträgt 1.000 Stück je Form und Farbe. Für dieselbe Figur in Rot und Blau bestellen Sie also mindestens 2.000 Stück, jeweils 1.000 pro Farbe.",
      },
      {
        question: "Was kosten Werkzeug und Muster?",
        answer:
          "Wir kalkulieren das Formwerkzeug und das Muster anhand von Größe, Form und Oberflächenveredelung und führen beide Positionen im Angebot getrennt auf.",
      },
      {
        question: "Können Sie unser Maskottchen als Squishy fertigen?",
        answer:
          "Ja. Senden Sie uns eine Vorder- und eine Seitenansicht. Wir prüfen die Kontur, schmale Stellen und die Platzierung des Logos, bevor wir die 3D-Ansicht erstellen.",
      },
      {
        question: "Wie lange dauern Bemusterung und Serienfertigung?",
        answer:
          "Nach Abstimmung des 3D-Entwurfs dauert die Musterfertigung 12–15 Tage. Nach der Musterfreigabe planen wir in der Regel 25–30 Tage für die Serie ein. Musterversand, Prüfung, Änderungen und Transport kommen hinzu. Die Frachtkosten weisen wir separat aus.",
      },
      {
        question: "Kann ich die Rückstellzeit wählen?",
        answer:
          "Ja. Zeigen Sie uns in einem Video, wie schnell sich die Figur nach dem Zusammendrücken wieder ausdehnen soll. Form, Größe und Schaumstoff beeinflussen das Ergebnis. Prüfen Sie die Rückstellzeit am fertigen Muster.",
      },
      {
        question: "Ist eine Verpackung mit unserer Marke möglich?",
        answer:
          "Wir prüfen Ihre Vorgaben für Logo, Einzelverpackung und Display. Teilen Sie uns die Stückzahl pro Schachtel und die gewünschte Position des Barcodes mit.",
      },
    ],
    ctaTitle: "Angebot für Ihren Entwurf anfragen",
    ctaText:
      "Senden Sie uns einen Link zur Zeichnung, die Maße, die Stückzahl je Form und Farbe sowie das Lieferland. Nennen Sie uns auch Ihren gewünschten Liefertermin.",
    ctaLabel: "Angebot anfragen",
  },
};
