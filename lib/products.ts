import { souvenirProducts } from "./souvenirs";
import { MINIMUM_ORDER_QUANTITY } from "./order-minimum";

export type ProductFilterGroup =
  | "squishy"
  | "plush"
  | "bag-charms"
  | "diy-crafts"
  | "emotional-gifts"
  | "oem";

export type ProductImageSet = {
  hero: string;
  detail?: string;
  packaging?: string;
  oemCase?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  tag: string;
  note: string;
  seoTitle?: string;
  customMaterial?: "PU" | "TPR";
  madeToOrderConcept?: boolean;
  seoDescription?: string;
  alt: string;
  keywords: string[];
  images: ProductImageSet;
  gallery?: { id: string; src: string; label: string }[];
  video?: string;
  videoUploadDate?: string;
  lastModified?: string;
  minimumOrderQuantity: number;
  featured?: boolean;
  bestseller?: boolean;
  availability?: "ready-stock";
  detailsOnRequest?: boolean;
  referenceSize?: string;
  filterGroup: ProductFilterGroup;
};

function images(slug: string, hero: string): ProductImageSet {
  return {
    hero,
    detail: `/images/products/${slug}/detail.png`,
    packaging: `/images/products/${slug}/packaging.png`,
    oemCase: `/images/products/${slug}/oem-case.png`,
  };
}

const productCatalog: Omit<Product, "minimumOrderQuantity">[] = [
  {
    slug: "custom-color-changing-pu-squishy",
    name: "Custom Color-Changing PU Squishy Toys",
    category: "Slow-Rising PU Foam / Custom Finishes",
    tag: "Color change · AI concepts",
    note: "A mango can turn from green to yellow in a warm hand. A whale can change color in sunlight. Choose the effect that fits your design, then customize the shape, foam feel and packaging. The gallery shows three AI concepts, each with two views of one design. We confirm the colors and response on a physical sample.",
    seoTitle: "Custom Color-Changing PU Squishy Toys | Heat & UV",
    seoDescription: "Design slow-rising PU squishies that change color with hand warmth or sunlight. Customize your shape, logo and packaging. MOQ 1,000 per shape and color.",
    alt: "AI concept of a smiling PU mango squishy shown green when cool and yellow when warm",
    keywords: ["custom color changing squishy toys", "heat sensitive squishy", "thermochromic PU foam", "UV color changing squishy", "slow rising mango squishy", "glow in the dark squishy"],
    images: { hero: "/images/products/custom-color-changing-pu-squishy/heat-mango.webp" },
    gallery: [
      { id: "made-to-order-concept", src: "/images/products/custom-color-changing-pu-squishy/heat-mango.webp", label: "Mango · Hand warmth" },
      { id: "sunlight", src: "/images/products/custom-color-changing-pu-squishy/uv-whale.webp", label: "Whale · Sunlight" },
      { id: "afterglow", src: "/images/products/custom-color-changing-pu-squishy/glow-star.webp", label: "Star · Afterglow" },
    ],
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-29",
    filterGroup: "squishy",
  },
  ...souvenirProducts,
  {
    slug: "custom-forklift-stress-ball",
    name: "Custom Forklift Stress Ball for Equipment Dealers",
    category: "PU Foam / Warehouse Equipment",
    tag: "AI concept",
    note: "Put your dealership name below the cab of a miniature forklift. This PU foam concept uses short, fixed forks and a broad orange panel that keeps the logo clear of the wheel arches. Send a side view of your fleet and a rear view of the counterweight for a custom shape quote.",
    seoTitle: "Custom Forklift Stress Balls for Equipment Dealers",
    seoDescription: "Plan a PU foam forklift giveaway for your warehouse equipment demo. Match your fleet colors and dealer logo. From 1,000 per shape and color.",
    alt: "AI concept of an orange forklift with two short black forks, blue-gray windows and a white LINHAO logo below the cab",
    keywords: ["custom forklift stress balls", "forklift shaped stress relievers", "branded forklift truck giveaways", "material handling promotional products"],
    images: { hero: "/images/products/custom-forklift-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-concrete-mixer-truck-stress-ball",
    name: "Custom Concrete Mixer Truck Stress Ball with Drum Logo",
    category: "PU Foam / Ready-Mix Concrete",
    tag: "AI concept",
    note: "Turn a ready-mix truck into a desk gift for contractors. The yellow cab leaves the white drum free for your company name. In this PU foam concept, a teal stripe sits at the back of the drum so the entire name stays visible from the side.",
    seoTitle: "Custom Concrete Mixer Truck Stress Balls with Logo",
    seoDescription: "Show your ready-mix fleet colors on a cement mixer stress ball. Compare logo layouts on the fixed PU foam drum. MOQ 1,000 per shape and color.",
    alt: "AI concept of a yellow concrete mixer truck with dark teal LINHAO lettering and a matching stripe on the white drum",
    keywords: ["custom concrete mixer truck stress balls", "cement mixer stress reliever", "ready mix concrete promotional gifts", "construction truck giveaways"],
    images: { hero: "/images/products/custom-concrete-mixer-truck-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-fire-truck-stress-ball",
    name: "Custom Fire Truck Stress Ball for Fire Department Events",
    category: "PU Foam / Fire Department Gifts",
    tag: "AI concept",
    note: "Commemorate a fire station anniversary with a miniature of the local engine. The red PU foam truck has a molded roof ladder and a white stripe for the department name. For an open house, put the date on a souvenir card so the same truck design works for future events.",
    seoTitle: "Custom Fire Truck Stress Balls for Fire Departments",
    seoDescription: "Design a foam fire engine with your station name, unit number and roof ladder for an open house. Request a quote from 1,000 pieces per shape and color.",
    alt: "AI concept of a red fire engine with a raised gray ladder, blue roof light and red LINHAO name on the white side panel",
    keywords: ["custom fire truck stress balls", "fire engine stress relievers", "fire department open house giveaways", "fire station anniversary gifts"],
    images: { hero: "/images/products/custom-fire-truck-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-tire-stress-ball",
    name: "Custom Tire Stress Ball with Your Dealership Logo",
    category: "PU Foam / Automotive Giveaways",
    tag: "AI concept",
    note: "Give service customers a miniature tire with your shop logo on the white center. The black PU foam tread wraps around the edge, leaving the circular face clear for print. For a joint promotion, ask for a second layout with the tire manufacturer's logo on the reverse.",
    seoTitle: "Custom Tire Stress Balls for Auto Shops & Dealers",
    seoDescription: "Choose the tread pattern and print your logo on a solid foam tire stress ball. Plan a service counter giveaway from 1,000 pieces per shape and color.",
    alt: "AI concept of an upright black tire with a chevron tread and navy LINHAO lettering across a solid white center",
    keywords: ["custom tire stress balls", "branded tyre stress relievers", "tire shop giveaways", "automotive promotional gifts"],
    images: { hero: "/images/products/custom-tire-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-container-ship-stress-ball",
    name: "Custom Container Ship Stress Ball for Shipping Lines",
    category: "PU Foam / Ocean Freight Gifts",
    tag: "AI concept",
    note: "Mark a new sailing with a miniature cargo ship in your fleet colors. The navy hull carries the shipping line name below two rows of colorful containers. Pair the one-piece PU foam ship with a route card showing the ports your service connects.",
    seoTitle: "Custom Container Ship Stress Balls for Shipping Lines",
    seoDescription: "Put your shipping line logo on the hull of a PU foam cargo ship. Choose container colors for a freight expo. MOQ 1,000 per shape and color.",
    alt: "AI concept of a navy container ship with white LINHAO lettering on the hull and teal, yellow and coral cargo on deck",
    keywords: ["custom container ship stress balls", "cargo ship stress relievers", "shipping line promotional gifts", "freight forwarder giveaways"],
    images: { hero: "/images/products/custom-container-ship-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-coffee-cup-stress-ball",
    name: "Custom Coffee Cup Stress Ball with Your Café Logo",
    category: "PU Foam / Café Giveaways",
    tag: "AI concept",
    note: "Give customers a miniature of your takeaway cup at a café opening. This PU foam AI concept shows a white logo on a terracotta band, a cream cup and a dark lid. Send a photo of your cup so we can compare a round café stamp with your full shop name.",
    seoTitle: "Custom Coffee Cup Stress Balls for Café Giveaways",
    seoDescription: "Put your café logo on a takeaway cup stress ball for a store opening. PU foam AI concept. Request a quote from 1,000 pieces per shape and color.",
    alt: "AI concept of a cream coffee cup stress ball with a dark lid and white LINHAO lettering on a terracotta band",
    keywords: ["custom coffee cup stress balls", "takeaway coffee cup stress relievers", "coffee shop grand opening giveaways", "branded gifts for coffee roasters"],
    images: { hero: "/images/products/custom-coffee-cup-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-passenger-jet-stress-ball",
    name: "Custom Passenger Jet Stress Ball for Airline Route Launches",
    category: "PU Foam / Airline Gifts",
    tag: "AI concept",
    note: "Turn your airline livery into a PU foam passenger jet for an inaugural flight. The white body, navy windows and turquoise accents in this AI concept show how a few details can identify a fleet. Print the departure and arrival cities on a souvenir boarding pass.",
    seoTitle: "Passenger Jet Stress Balls for Airline Route Launches",
    seoDescription: "Plan a foam passenger jet with your airline livery and a route launch card. AI concept for custom orders from 1,000 pieces per shape and color.",
    alt: "AI concept of a white LINHAO passenger jet stress ball with navy windows and turquoise accents",
    keywords: ["custom passenger jet stress ball", "airline livery stress toys", "airline route launch giveaways", "inaugural flight souvenirs"],
    images: { hero: "/images/products/custom-passenger-jet-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-excavator-stress-ball",
    name: "Custom Excavator Stress Ball for Heavy Equipment Dealers",
    category: "PU Foam / Equipment Giveaways",
    tag: "AI concept",
    note: "Bring a miniature of your excavator to a dealer open house or rental counter. This yellow PU foam AI concept has dark tracks and a bucket tucked close to the body. On a side photo of the machine, mark where the dealership name should go.",
    seoTitle: "Custom Excavator Stress Balls with Dealer Logos",
    seoDescription: "Design a PU foam excavator giveaway with your fleet colors and dealer logo. AI concept for equipment shows. MOQ 1,000 pieces per shape and color.",
    alt: "AI concept of a yellow excavator stress ball with dark tracks and a bucket folded close to the body",
    keywords: ["custom excavator stress balls", "digger stress reliever with logo", "heavy equipment dealer giveaways", "construction machinery promotional gifts"],
    images: { hero: "/images/products/custom-excavator-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-pill-bottle-stress-ball",
    name: "Custom Pill Bottle Stress Ball for Pharmacy Giveaways",
    category: "PU Foam / Pharmacy Gifts",
    tag: "AI concept",
    note: "For a pharmacy opening, put the store name on a bottle-shaped PU foam squeeze toy. This AI concept pairs an amber body and a molded white cap with teal lettering on a white band. The cap stays fixed and the solid toy has no compartment for medicine.",
    seoTitle: "Custom Pill Bottle Stress Balls for Pharmacies",
    seoDescription: "Plan a solid PU foam pill bottle stress ball with your pharmacy logo and a fixed cap. AI design concept. MOQ 1,000 pieces per shape and color.",
    alt: "AI concept of an amber pill bottle stress ball with a white cap and teal LINHAO logo on a white band",
    keywords: ["custom pill bottle stress ball", "pharmacy promotional giveaways", "medicine bottle shaped stress reliever", "pharmacy trade show gifts"],
    images: { hero: "/images/products/custom-pill-bottle-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-shipping-container-stress-ball",
    name: "Custom Shipping Container Stress Ball with Freight Logo",
    category: "PU Foam / Freight Giveaways",
    tag: "AI concept",
    note: "Give freight customers a miniature cargo container at a port tour or logistics expo. This blue PU foam AI concept reserves a smooth panel for a white company name. The ribs and end doors keep the container recognizable even at desk size.",
    seoTitle: "Custom Shipping Container Stress Balls with Logo",
    seoDescription: "Request a PU foam cargo container stress ball with a smooth side panel for your freight logo. AI concept. MOQ 1,000 pieces per shape and color.",
    alt: "AI concept of a blue shipping container stress ball with white LINHAO lettering and molded end doors",
    keywords: ["custom shipping container stress balls", "cargo container stress relievers", "freight forwarder giveaways", "container shipping promotional products"],
    images: { hero: "/images/products/custom-shipping-container-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-delivery-truck-stress-ball",
    name: "Custom Delivery Truck Stress Ball with Logo",
    category: "PU Foam / Logistics Gifts",
    tag: "AI concept",
    note: "Turn a fleet vehicle into a PU foam giveaway for a logistics show or depot opening. This AI concept pairs an orange cab with a cream cargo box. Use the long side panel for your company name and send a side view of your truck to plan the proportions.",
    seoTitle: "Custom Delivery Truck Stress Balls with Logo",
    seoDescription: "Plan a custom PU foam box truck with your fleet colors and side logo. Request a quote for 1,000 or more per shape and color. AI design concept.",
    alt: "AI concept for a delivery truck stress ball with an orange cab, cream cargo box and black wheels",
    keywords: ["custom delivery truck stress balls", "box truck stress relievers", "promotional truck stress balls with logo", "logistics trade show giveaways"],
    images: { hero: "/images/products/custom-delivery-truck-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-hard-hat-stress-ball",
    name: "Custom Hard Hat Stress Ball for Construction Events",
    category: "PU Foam / Construction Gifts",
    tag: "AI concept",
    note: "Put a contractor’s logo above the brim of a yellow hard hat stress ball. This AI concept shows how the curved front can carry a compact mark for a groundbreaking or construction expo. The PU foam miniature is a promotional squeeze toy only.",
    seoTitle: "Custom Hard Hat Stress Balls for Construction Gifts",
    seoDescription: "Customize a PU foam hard hat stress ball for a contractor event. Compare front logo placement and packaging from 1,000 per shape and color. AI concept.",
    alt: "AI concept for a yellow construction hard hat stress ball with a front panel for a company logo",
    keywords: ["custom hard hat stress balls", "construction helmet stress relievers", "contractor promotional products", "groundbreaking giveaways"],
    images: { hero: "/images/products/custom-hard-hat-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    slug: "custom-piggy-bank-stress-ball",
    name: "Custom Piggy Bank Stress Ball for Banks & Credit Unions",
    category: "PU Foam / Financial Gifts",
    tag: "AI concept",
    note: "Plan a coral pink piggy bank stress ball for a savings campaign or new branch opening. This AI concept leaves room on the rounded side for a bank logo. A painted dash suggests a coin slot. The PU foam pig cannot hold coins.",
    seoTitle: "Custom Piggy Bank Stress Balls with Bank Logos",
    seoDescription: "Explore a custom PU foam piggy bank giveaway for banks and credit unions. Choose a side logo and campaign card from 1,000 per shape and color. AI concept.",
    alt: "AI concept for a coral pink piggy bank stress ball with a painted coin-slot detail and a curved logo area",
    keywords: ["custom piggy bank stress balls", "pig shaped stress relievers", "bank giveaways", "credit union promotional gifts"],
    images: { hero: "/images/products/custom-piggy-bank-stress-ball/concept.webp" },
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: "2026-12-27",
    filterGroup: "squishy",
  },
  {
    "slug": "house-squishy",
    "name": "Custom House Squishy – Slow-Rising PU Foam Stress Ball",
    "category": "House-Shaped Stress Balls / Custom Logo Gifts",
    "tag": "Roof logo option",
    "note": "Put your logo on the roof of a slow-rising PU foam house. Choose a wide roof for a long company name, a compact house for a short logo, or a round cottage with painted garden details. Orders start at 1,000 pieces.",
    "seoTitle": "House Squishy | Custom Real Estate Stress Balls",
    "seoDescription": "Compare three slow-rising PU house stress balls with a custom roof logo for open houses and closing gifts. Request a printed sample and a quote from 1,000 pieces.",
    "alt": "Custom house squishy with white walls, a red door and a LINHAO logo mockup on the teal roof",
    "keywords": [
      "house squishy",
      "house shaped stress balls",
      "custom house stress balls with logo",
      "slow rising PU foam squishy",
      "real estate promotional gifts",
      "construction company giveaways",
      "home insurance promotional items"
    ],
    "images": {
      "hero": "/images/products/house-squishy/linhao-house-squishy-logo-mockup.png",
      "detail": "/images/products/house-squishy/teal-roof-house-squishy.png"
    },
    "gallery": [
      {
        "id": "roof-logo",
        "src": "/images/products/house-squishy/linhao-house-squishy-logo-mockup.png",
        "label": "LINHAO roof logo mockup"
      },
      {
        "id": "plain-roof",
        "src": "/images/products/house-squishy/teal-roof-house-squishy.png",
        "label": "Plain teal roof"
      },
      {
        "id": "wide-roof",
        "src": "/images/products/house-squishy/dark-roof-house-stress-ball.png",
        "label": "Wide charcoal roof"
      },
      {
        "id": "round-cottage",
        "src": "/images/products/house-squishy/round-cottage-squishy.png",
        "label": "Round cottage, front and back"
      }
    ],
    "lastModified": "2026-12-26",
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "stretchable-animal-toys",
    "name": "Stretchable Animal Toys — Sand-Filled Striped Cats",
    "category": "TPR Stretchy Cats / Wholesale",
    "tag": "4 cat colors",
    "note": "These striped cats have a rounded body, short paws and a curled tail. Pull gently across the body to stretch the flexible TPR shell, or squeeze the sand filling to reshape the cat. Order from 1,000 pieces per style and mix the four cat colors in one order.",
    "seoTitle": "Stretchable Animal Toys | Sand-Filled TPR Cats",
    "seoDescription": "Wholesale stretchy cat toys with a TPR shell and sand filling. Mix four striped cat colors from 1,000 pieces per style. Request a quote for your assortment.",
    "alt": "White, charcoal, gray and orange stretchable cat toys with contrasting stripes and curled tails",
    "keywords": [
      "stretchable animal toys",
      "stretchy cat",
      "sand filled cat toy",
      "stretchy cat stress toy",
      "TPR stretch animals",
      "wholesale stretchy cats"
    ],
    "images": {
      "hero": "/images/products/stretchy-toys/striped-stretchy-cats.png",
      "detail": "/images/products/stretchy-toys/stretchy-cat-demonstration.png"
    },
    "gallery": [
      {
        "id": "cats",
        "src": "/images/products/stretchy-toys/striped-stretchy-cats.png",
        "label": "Four striped cat colors"
      },
      {
        "id": "stretch",
        "src": "/images/products/stretchy-toys/stretchy-cat-demonstration.png",
        "label": "Gray cat stretch illustration"
      }
    ],
    "lastModified": "2026-12-13",
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "stretchy-sea-animals",
    "name": "Stretchy Sea Animals — Stretchy Shark, Dolphin, Squid & Turtle",
    "category": "Sand-Filled TPR Animals / Wholesale",
    "tag": "4 sea animals",
    "note": "Choose the stretchy shark with an open jaw and upright dorsal fin, or build an ocean display with the dolphin, squid and turtle. Each toy has a flexible TPR shell filled with sand. Order from 1,000 pieces per style, with mixed colors available within each style.",
    "seoTitle": "Stretchy Sea Animals | Stretchy Shark & TPR Toys",
    "seoDescription": "Source sand-filled TPR sea animals in bulk. Choose a stretchy shark, dolphin, squid or turtle. Mix colors within each style from 1,000 pieces per style.",
    "alt": "Sand-filled TPR sea animals including a speckled dolphin, blue squid, orange-shelled turtle and golden shark",
    "keywords": [
      "stretchy sea animals",
      "stretchy shark",
      "stretchable animal toys",
      "sand filled shark toy",
      "stretchy sea creatures",
      "TPR ocean animal toys",
      "wholesale shark squeeze toys"
    ],
    "images": {
      "hero": "/images/products/stretchy-toys/stretchy-sea-animals.png",
      "detail": "/images/products/stretchy-toys/stretchy-shark.png"
    },
    "gallery": [
      {
        "id": "sea-animals",
        "src": "/images/products/stretchy-toys/stretchy-sea-animals.png",
        "label": "Dolphin, squid, turtle and shark"
      },
      {
        "id": "shark",
        "src": "/images/products/stretchy-toys/stretchy-shark.png",
        "label": "Stretchy shark close-up"
      }
    ],
    "lastModified": "2026-12-13",
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "stretchy-noodle-fidget-toys",
    "name": "Stretchy Noodle Fidget Toys — Wavy TPR Sensory Strings",
    "category": "TPR Sensory Toys / Wholesale",
    "tag": "6 colors shown",
    "note": "Each stretchy noodle toy gathers multiple wavy TPR strands into a soft bundle. Pull the strands gently, fan them out or gather them in one hand. Choose a single color or mix colors from 1,000 pieces per style. Tell us how many bundles you want in each retail pack.",
    "seoTitle": "Stretchy Noodle Fidget Toys | TPR Sensory Strings",
    "seoDescription": "Wholesale stretchy noodles with multiple wavy TPR strands. Choose a color mix from 1,000 pieces per style and request pricing for individual packs or assortments.",
    "alt": "Six bundles of wavy TPR fidget noodles draped over a hand in pink, green, yellow, red, blue and purple",
    "keywords": [
      "stretchy noodle fidget toys",
      "stretchy noodles",
      "TPR sensory strings",
      "stretchy spaghetti toy",
      "multi strand fidget noodles",
      "wholesale stretchy string toys"
    ],
    "images": {
      "hero": "/images/products/stretchy-toys/stretchy-noodle-fidget-toys.png"
    },
    "gallery": [
      {
        "id": "noodles",
        "src": "/images/products/stretchy-toys/stretchy-noodle-fidget-toys.png",
        "label": "Six colors of wavy noodle bundles in hand"
      }
    ],
    "lastModified": "2026-12-13",
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "apple-squishy",
    "name": "Apple Squishy — Red & Green TPR Fruit Squeeze Toys",
    "category": "TPR Fruit Squishy / Wholesale",
    "tag": "Mix colors · 1,000 total",
    "note": "Order red and green apple squishies together from 1,000 pieces total. Each apple has a flexible TPR shell, a petroleum jelly filling and a glossy, glittery finish. The red apple has a clear leaf and stem, while the green apple has a short clear stem. Tell us how many of each color you want and how you plan to pack them for retail.",
    "seoTitle": "Apple Squishy Wholesale | Red & Green TPR Fruit Toys",
    "seoDescription": "Buy red and green TPR apple squishies with petroleum jelly filling. Mix both colors in a 1,000-piece order. Request wholesale pricing and packaging options.",
    "alt": "Glossy red apple squishy with fine glitter, a clear stem and a translucent leaf",
    "keywords": [
      "apple squishy",
      "TPR apple squishy",
      "red apple squishy",
      "green apple squishy",
      "glitter apple squeeze toy",
      "petroleum jelly filled squishy",
      "apple stress ball",
      "wholesale fruit squishies",
      "bulk apple squishy toys"
    ],
    "images": {
      "hero": "/images/products/apple-squishy/red-apple-squishy.png",
      "detail": "/images/products/apple-squishy/green-apple-squishy.png"
    },
    "gallery": [
      {
        "id": "red-apple",
        "src": "/images/products/apple-squishy/red-apple-squishy.png",
        "label": "Red apple with clear leaf"
      },
      {
        "id": "green-apple",
        "src": "/images/products/apple-squishy/green-apple-squishy.png",
        "label": "Green apple in hand"
      }
    ],
    "lastModified": "2026-12-12",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-bull-mascot-stress-toy",
    "name": "Custom Bull Mascot Stress Toy — Logo & QR Code Gifts",
    "category": "PU Mascot Stress Toy / Brand Promotional Gifts",
    "tag": "PU Foam · Custom Logo & QR Code · MOQ 1,000",
    "note": "Develop a bull mascot stress toy for brand merchandise, event giveaways and corporate gift programs. This PU foam design provides a starting point for reviewing character artwork, body colors and company logo placement. The seated blue bull is an AI-generated concept showing a white LINHAO wordmark on the belly. If you need QR code printing, send your chosen destination URL, logo artwork, preferred code position, target dimensions and quantity for a separate artwork review. Review QR contrast, printed size, clear space and placement on the curved foam surface, then scan the decorated physical sample before approving any QR printing for production. MOQ is 1,000 pieces; confirm the design, color and packing allocation in the quotation. Approve the squeeze feel, finish and final artwork on the sample. Sampling, production and delivery timing are quoted for the agreed specification and destination.",
    "seoTitle": "Custom Bull Stress Ball | Logo & QR Code Mascot Gifts",
    "seoDescription": "Custom PU bull mascot stress toys with company logo and QR code artwork. MOQ 1,000 pieces. Review URL, print placement and sample scanning, then request a quote.",
    "alt": "Seated blue bull stress toy concept with cream horns and a white LINHAO logo on its belly",
    "keywords": [
      "custom bull mascot stress toy",
      "custom bull stress balls",
      "brand mascot stress toys",
      "bull squishy toy",
      "custom character promotional toys",
      "custom QR code stress balls",
      "QR code promotional toys",
      "custom logo mascot gifts",
      "PU foam bull squeeze toy",
      "mascot stress toys wholesale"
    ],
    "images": {
      "hero": "/images/products/custom-bull-mascot-stress-toy/blue-bull-linhao.png"
    },
    "gallery": [
      {
        "id": "linhao-logo-branding-reference",
        "src": "/images/products/custom-bull-mascot-stress-toy/blue-bull-linhao.png",
        "label": "AI-generated LINHAO mascot concept"
      }
    ],
    "lastModified": "2026-12-25",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-twisted-marshmallow-squishy",
    "name": "Custom Twisted Marshmallow Squishy — Pastel PU Slow-Rising Toy",
    "category": "PU Slow-Rising Squishy / Pastel Candy Toys",
    "tag": "Slow Rising · PU Foam · MOQ 1,000 Pieces",
    "note": "Develop a twisted marshmallow squishy assortment for toy shops, gift retailers and candy-themed merchandise. This slow-rising PU foam squeeze toy has rounded spiral ridges that wrap around a marshmallow-style body. The supplied appearance photo shows pastel pink, light blue and yellow bands, with the twist visible from the sides and ends. Send the reference or your artwork, preferred color layout, target dimensions and packaging requirements for a custom wholesale quotation. MOQ is 1,000 pieces. Confirm the shape, color placement, surface finish and slow-rise feel on a physical sample before approving production. Sampling, packing and delivery timing are quoted for the agreed specification and destination. This is a non-edible toy. The group photo illustrates the product appearance; the number of toys in each retail pack is confirmed with the order.",
    "seoTitle": "Marshmallow Squishy | Custom Twisted PU Toys Wholesale",
    "seoDescription": "Custom twisted marshmallow squishy toys in slow-rising PU foam. Pastel candy-style design, artwork and packing review, MOQ 1,000 pieces. Get a wholesale quote.",
    "alt": "Four twisted marshmallow squishy toy references with rounded pastel pink, light blue and yellow spiral bands on a white background",
    "keywords": [
      "marshmallow squishy",
      "twisted marshmallow squishy",
      "custom marshmallow squishy toys",
      "slow rising marshmallow squishy",
      "PU foam marshmallow toy",
      "pastel candy squishy",
      "marshmallow squishy wholesale",
      "bulk candy squeeze toys",
      "marshmallow stress toy",
      "custom pastel squishy toys"
    ],
    "images": {
      "hero": "/images/products/custom-twisted-marshmallow-squishy/pastel-twisted-marshmallow-reference.png"
    },
    "gallery": [
      {
        "id": "twisted-marshmallow-reference",
        "src": "/images/products/custom-twisted-marshmallow-squishy/pastel-twisted-marshmallow-reference.png",
        "label": "Twisted marshmallow · pastel product appearance reference"
      }
    ],
    "lastModified": "2026-12-06",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-tpr-kitten-squishy-multipack",
    "name": "Teenie Cool Kittens Multipack — Custom TPR Cat Squishy Set",
    "category": "TPR Cat Squishy / Custom Logo Multipacks",
    "tag": "Custom Logo · TPR · MOQ 1,000 Pieces",
    "note": "Source a TPR kitten squishy multipack for retail gift assortments and branded promotional programs. The supplied packaging reference shows four cat-shaped squeeze toys in pink, purple, green and orange, displayed in a black window box. The purple close-up provides an additional kitten appearance reference. Logo customization is supported: send your artwork and mark the proposed position on the toy or carton so we can review the usable area and confirm the finished result on a sample. MOQ is 1,000 pieces; confirm the quantity allocation and the number of finished multipacks in the quotation. This listing follows the existing kitten style. The main image is an AI-edited packaging reference; confirm the final shape, surface detail, color mix and printed artwork on a physical sample. Send your quantity, logo file, packing requirements, delivery postcode and required arrival date for a wholesale quotation.",
    "seoTitle": "TPR Cat Squishy Multipack | Custom Logo, MOQ 1,000",
    "seoDescription": "Teenie Cool Kittens Multipack: TPR cat squishy toys with custom logo options. Four-cat packaging reference, MOQ 1,000 pieces. Request wholesale pricing.",
    "alt": "Edited packaging reference showing four pink, purple, green and orange TPR kitten squishy toys in a black window box",
    "keywords": [
      "Teenie Cool Kittens Multipack",
      "TPR cat squishy toys",
      "mini cat squishy set",
      "kitten squishy multipack",
      "cat squeeze toys wholesale",
      "custom logo cat squishy",
      "cat shaped stress toys",
      "TPR animal squishy set",
      "kitten squishy gift set",
      "bulk cat squishy toys"
    ],
    "images": {
      "hero": "/images/products/custom-tpr-kitten-squishy-multipack/four-cat-window-box-reference.png"
    },
    "gallery": [
      {
        "id": "packaging-reference",
        "src": "/images/products/custom-tpr-kitten-squishy-multipack/four-cat-window-box-reference.png",
        "label": "Four-cat multipack · AI-edited packaging reference"
      },
      {
        "id": "purple-kitten-reference",
        "src": "/images/products/custom-tpr-kitten-squishy-multipack/purple-kitten-appearance-reference.png",
        "label": "Purple kitten · appearance reference"
      }
    ],
    "lastModified": "2026-12-06",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-tooth-shaped-pu-stress-balls",
    "name": "Custom Tooth-Shaped PU Stress Balls — Dental Logo Gifts",
    "category": "Custom PU Foam / Dental Promotional Gifts",
    "tag": "Custom Dental Logo · MOQ 1,000",
    "customMaterial": "PU",
    "note": "Source a custom tooth shaped PU stress ball for dental-practice giveaways, dental trade shows and branded gift programs. The white molar reference has a rounded crown, molded grooves and broad sides for logo decoration. Choose a plain molar or develop an original smiling tooth character, with custom foam softness, colors and packaging. Reference printing illustrates logo placement; your order uses your approved artwork. The smiling illustration is an AI-generated design concept, not a product photograph. MOQ is 1,000 pieces per shape and per color. Sampling takes 12–15 days and bulk production takes 25–30 days, subject to the confirmed schedule; approval, sample shipment and freight transit are separate. Send the target dimensions, quantity split, logo file, packaging choice, delivery postcode and arrival date for a wholesale quotation. Approve the shape, squeeze feel, recovery and print legibility on a physical sample before production.",
    "seoTitle": "Custom Tooth Stress Balls | Dental Clinic Giveaways",
    "seoDescription": "Order tooth-shaped PU stress balls with a dental practice logo. Choose a white molar or smiling design and check the print on a sample. MOQ 1,000 per shape and color.",
    "alt": "Two white molar-shaped stress ball references showing molded crown grooves and a blue dental logo placement example",
    "keywords": [
      "tooth shaped PU stress ball",
      "custom tooth stress balls",
      "dental stress balls with logo",
      "tooth shaped stress ball wholesale",
      "dentist promotional gifts",
      "molar stress ball",
      "PU foam tooth squeeze toy",
      "custom tooth squishy",
      "dental clinic giveaway stress balls",
      "tooth stress reliever"
    ],
    "images": {
      "hero": "/images/products/custom-tooth-shaped-pu-stress-balls/white-molar-logo-reference.png"
    },
    "gallery": [
      {
        "id": "molar-reference",
        "src": "/images/products/custom-tooth-shaped-pu-stress-balls/white-molar-logo-reference.png",
        "label": "White molar shape and logo placement reference"
      },
      {
        "id": "design-concept",
        "src": "/images/products/custom-tooth-shaped-pu-stress-balls/smiling-tooth-design-concept.png",
        "label": "AI-generated design concept — not a product photograph"
      }
    ],
    "lastModified": "2026-12-26",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-mushroom-pu-squishy-toys",
    "name": "Custom Mushroom Squishy Toys — Slow-Rising PU Stress Balls",
    "category": "Custom PU Foam / Mushroom Character Toys",
    "tag": "Custom Cap, Colors & Face · MOQ 1,000",
    "customMaterial": "PU",
    "note": "Create a mushroom squishy range for gift shops, character merchandise or branded giveaways. The main reference photo shows a red cap with white spots above a yellow stem with large eyes and pink cheeks. Customize the cap outline, stem proportions, surface pattern and original face artwork in slow-rising polyurethane (PU) foam. The multicolor sheet offers additional cap and face directions for review; choose your preferred style and confirm its PU foam construction on a sample. The small red-cap illustration is an AI-generated design concept, not a product photograph. This listing covers non-electronic mushroom squeeze toys. For a private-label or promotional mushroom stress ball, send your logo and mark the preferred decoration area. MOQ is 1,000 pieces per shape and per color. Sampling takes 12–15 days and bulk production takes 25–30 days, subject to the agreed project schedule; approval, sample shipment and freight transit are separate. Send the target height, cap width, quantity split, retail packaging choice, delivery postcode and arrival date for a wholesale quotation. Approve the softness, recovery response, dimensions and finish on the physical sample before production. No measured size, unit weight or recovery time is established by the reference images.",
    "seoTitle": "Mushroom Squishy Toys | Custom PU Stress Balls Wholesale",
    "seoDescription": "Custom mushroom squishy toys in slow-rising PU foam. Choose cap shapes, kawaii faces, colors, logos and retail packaging. MOQ 1,000 per shape and color. Get a quote.",
    "alt": "Red mushroom squishy reference with white cap spots, a yellow stem, large black eyes and pink cheeks",
    "keywords": [
      "mushroom squishy",
      "custom mushroom squishy toys",
      "mushroom stress ball",
      "slow rising mushroom squishy",
      "PU foam mushroom squeeze toy",
      "kawaii mushroom squishy",
      "mushroom squishy wholesale",
      "custom mushroom stress balls with logo",
      "toadstool squishy toy",
      "slow rebound mushroom toys"
    ],
    "images": {
      "hero": "/images/products/custom-mushroom-pu-squishy-toys/red-cap-mushroom-reference.png"
    },
    "gallery": [
      {
        "id": "red-cap-reference",
        "src": "/images/products/custom-mushroom-pu-squishy-toys/red-cap-mushroom-reference.png",
        "label": "Red-cap mushroom product appearance reference"
      },
      {
        "id": "color-style-reference",
        "src": "/images/products/custom-mushroom-pu-squishy-toys/mushroom-color-style-reference.png",
        "label": "Mushroom color and face references — confirm the selected PU design"
      },
      {
        "id": "design-concept",
        "src": "/images/products/custom-mushroom-pu-squishy-toys/mushroom-design-concept.png",
        "label": "AI-generated design concept — not a product photograph"
      }
    ],
    "lastModified": "2026-12-06",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-pickle-squishy-stress-balls",
    "name": "Custom Pickle Squishy & Logo Stress Balls — Slow-Rising Squeeze Toys",
    "category": "Custom PU Foam / Food-Shaped Promotional Toys",
    "tag": "Pickle & Cucumber Shapes · MOQ 1,000",
    "customMaterial": "PU",
    "note": "Develop a custom pickle squishy for a food-themed gift collection, novelty retail range or branded giveaway. The handheld reference shows a dark-green cucumber-shaped squeeze toy with molded bumps and a smiling face. Use that silhouette as a starting point, or send your own pickle character drawing for a slow-rising PU foam design. Review the curve, body length, surface texture, face artwork, green color and logo area before sampling. The lighter-green illustration is an AI-generated design concept, not a product photograph or a second approved sample. Custom pickle stress balls can be quoted with logo decoration and individual retail packaging. MOQ is 1,000 pieces per shape and per color. Send your target dimensions, quantity split, logo file, packing requirements, delivery postcode and required arrival date for a wholesale quotation. Approve the softness, recovery response, surface finish and final dimensions on a physical sample; no recovery time or measured size is established by these images. These food-shaped squeeze toys are non-edible.",
    "seoTitle": "Custom Pickle Squishy & Stress Balls | Slow-Rising Toys",
    "seoDescription": "Custom pickle squishy toys and logo stress balls in slow-rising PU foam. Cucumber shapes, colors and retail packaging. MOQ 1,000 per shape and color. Get a quote.",
    "alt": "Hand holding a dark-green pickle-shaped squeeze toy with molded bumps, black eyes and a smiling face",
    "keywords": [
      "pickle squishy",
      "custom pickle stress balls",
      "pickle stress ball",
      "slow rising pickle squishy",
      "cucumber squishy toy",
      "custom cucumber stress balls",
      "pickle squeeze toy",
      "food shaped stress balls with logo",
      "pickle squishy wholesale",
      "PU foam promotional gifts"
    ],
    "images": {
      "hero": "/images/products/custom-pickle-squishy-stress-balls/handheld-pickle-reference.png"
    },
    "gallery": [
      {
        "id": "handheld-reference",
        "src": "/images/products/custom-pickle-squishy-stress-balls/handheld-pickle-reference.png",
        "label": "Handheld pickle appearance reference"
      },
      {
        "id": "design-concept",
        "src": "/images/products/custom-pickle-squishy-stress-balls/pickle-design-concept.png",
        "label": "AI-generated design concept — not a product photograph"
      }
    ],
    "lastModified": "2026-12-06",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-jumbo-cookie-squishy-pillow",
    "name": "Jumbo Cookie Squishy Toy & Custom Pillow",
    "category": "Food Squishy / Novelty Cushions",
    "tag": "Jumbo Size · Slow Rise",
    "note": "Add a jumbo cookie squishy to a bakery-themed gift or novelty cushion range. This slow-rising design has a round, golden-orange biscuit face, raised candy-colored dots and a small smile. Choose a throw-pillow or back-cushion size for your project and send the required diameter and thickness; the photograph is a style reference, not a measured size specification. For wholesale comparison, ask for the same face artwork and packing at each proposed size. We can review colors, squeeze feel and retail packaging before sampling. Our usual factory minimum is 1,000 pieces; confirm the allocation by design and color for your chosen construction. The final material, dimensions, weight and packing are confirmed in the quotation and sample.",
    "seoTitle": "Giant Cookie Squishy | Custom Slow-Rising Food Pillow",
    "seoDescription": "Source jumbo cookie squishy toys in a custom pillow format. Compare diameter, thickness, squeeze feel and packed size, then request a wholesale quote.",
    "alt": "Round orange cookie squishy pillow with raised multicolored candy dots, black eyes with white highlights and pink cheeks",
    "keywords": [
      "jumbo squishy toys",
      "jumbo cookie squishy",
      "cookie squishy pillow",
      "slow rising squishy cushion",
      "custom biscuit cushion",
      "wholesale cookie shaped pillow"
    ],
    "images": {
      "hero": "/images/products/custom-jumbo-cookie-squishy-pillow/candy-dot-cookie.jpg"
    },
    "gallery": [
      {
        "id": "cookie-pillow",
        "src": "/images/products/custom-jumbo-cookie-squishy-pillow/candy-dot-cookie.jpg",
        "label": "Candy-dot cookie cushion"
      }
    ],
    "lastModified": "2026-12-25",
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
{
  "slug": "custom-toast-waffle-pu-squishy-toys",
  "name": "Custom Toast & Waffle PU Squishy Toys",
  "category": "Custom PU Foam / Food & Character Designs",
  "tag": "From Your Artwork · Slow-Rising PU",
  "customMaterial": "PU",
  "note": "Turn your artwork into custom slow-rising PU squishy toys, with smiling toast-sandwich and waffle designs as the main food-shape references. The toast-style character combines orange bread layers, a white filling and chocolate-colored details; the round waffle has a molded grid, chocolate-style topping and a yellow butter detail. Request your own bread, cake, dessert or character shape, dimensions, colors, face artwork, logo and packaging. The original hand-squeeze collage shows how these references compress; approve softness, recovery response and surface finish on a physical sample. The English presentation images are localized from the supplied references, while the multi-view sheet also illustrates bear and character design directions. MOQ is 1,000 pieces per shape and per color. Send front and side artwork, target dimensions, quantity per color, delivery country and required arrival date for an OEM quotation. Sampling takes 12–15 days and bulk production takes 25–30 days, subject to the agreed project schedule; approval, sample shipment and freight transit are separate. Final size, weight, recovery time and packing are confirmed during development. These are non-edible toys.",
  "seoTitle": "Custom Toast & Waffle PU Squishy Toys | Slow-Rising OEM",
  "seoDescription": "Custom toast and waffle PU squishy toys made from your artwork. Slow-rising foam, custom colors, logos and packaging. MOQ 1,000 per shape and color. Get a quote.",
  "alt": "English presentation of smiling orange-and-white toast sandwich and round waffle PU squishy toys, including a hand-squeezed toast reference",
  "keywords": [
    "custom toast squishy",
    "custom waffle squishy",
    "custom PU squishy toys",
    "slow rising food squishy toys",
    "custom squishy toys from artwork",
    "custom cake squishy",
    "slow rebound foam toys",
    "food squishy OEM manufacturer"
  ],
  "images": {
    "hero": "/images/products/custom-toast-waffle-pu-squishy-toys/custom-pu-squishy-english.webp"
  },
  "gallery": [
    {
      "id": "english-hero",
      "src": "/images/products/custom-toast-waffle-pu-squishy-toys/custom-pu-squishy-english.webp",
      "label": "Toast and waffle · English presentation"
    },
    {
      "id": "artwork",
      "src": "/images/products/custom-toast-waffle-pu-squishy-toys/artwork-to-squishy-english.webp",
      "label": "Artwork to squishy · English presentation"
    },
    {
      "id": "squeeze",
      "src": "/images/products/custom-toast-waffle-pu-squishy-toys/squeeze-photo-sequence.webp",
      "label": "Original hand-squeeze photo sequence"
    },
    {
      "id": "shape-views",
      "src": "/images/products/custom-toast-waffle-pu-squishy-toys/custom-shapes-view-references.webp",
      "label": "Food and character designs · multi-view references"
    }
  ],
  "lastModified": "2026-11-22",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
  {
    slug: "kawaii-smiley-banana-squishy-toys",
    name: "Kawaii Squishy Toys — Smiley Banana",
    category: "TPR + Building Block Clay / Wholesale",
    tag: "Cute Fruit Style · MOQ 1,000",
    note: "These kawaii squishy toys pair a yellow smiley banana shape with green tips, individual clear boxes and a matching countertop tray, as shown in the catalog. The TPR outer shell contains building block clay and petroleum jelly filling. Wholesale orders start at 1,000 pieces per style, with listed outer-carton options of 144 or 288 pieces. Review the filled squeeze feel on a sample and confirm the final packing allocation. Ask about color, face artwork, retail labels and display-artwork changes for this existing style. Send your quantity, delivery postcode, packing requirements and arrival date for a wholesale quote. These are non-edible toys.",
    seoTitle: "Kawaii Squishy Toys Wholesale | Smiley Banana, MOQ 1,000",
    seoDescription: "Wholesale kawaii squishy toys in a smiley banana design. TPR shell with clay and petroleum jelly filling, clear retail boxes and MOQ 1,000 per style. Request a quote.",
    alt: "Yellow smiley banana squishy toys with green tips, individual clear retail boxes and a banana-themed display tray",
    keywords: ["kawaii squishy toys", "kawaii squishy toys wholesale", "smiley banana squishy", "cute squishy toys bulk", "banana squishy wholesale", "clay filled fruit squishy"],
    images: { hero: "/images/products/kawaii-smiley-banana-squishy-toys/catalog-display.jpg" },
    gallery: [{ id: "catalog-display", src: "/images/products/kawaii-smiley-banana-squishy-toys/catalog-display.jpg", label: "Catalog smiley banana and retail display" }],
    lastModified: "2026-11-18",
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
{
  "slug": "caramel-pudding-building-block-clay-squishy",
  "name": "Caramel Pudding Building Block Clay Squishy",
  "category": "TPR + Building Block Clay / Wholesale",
  "tag": "Petroleum Jelly Fill · Retail Display",
  "note": "A caramel pudding character in a clear individual pack, presented in a countertop display marked 12 packs per display box. This food-shaped squeeze toy combines a TPR outer shell with building block clay and petroleum jelly filling, as confirmed for this catalog range. Compare the filled squeeze feel with a physical sample when choosing an assortment for your gift shop, novelty store or sensory-toy range. The catalog photograph shows 12 individual packs in a countertop display box. Confirm the final display count and outer shipping carton separately. Ask about the selected color, retail labels, display artwork and mixed-style order options. Send the quantity per style, destination country, packaging requirements and requested receiving date for a wholesale quotation. The minimum is 1,000 pieces per style. Confirm dimensions, unit weight, availability and dispatch timing for your order. The food shape is a non-edible toy. Approve the intended age grade, labeling and product-specific testing documentation for your destination market.",
  "seoTitle": "Caramel Pudding Building Block Clay Squishy Wholesale",
  "seoDescription": "Wholesale caramel pudding building block clay squishy with TPR shell, petroleum jelly fill and retail display packaging. Request samples, packing details and bulk pricing.",
  "alt": "A caramel pudding character in a clear individual pack, presented in a countertop display marked 12 packs per display box.",
  "keywords": [
    "caramel pudding squishy wholesale",
    "building block clay squishy",
    "petroleum jelly filled squishy",
    "TPR filled squishy toys",
    "food shaped squishy toys bulk",
    "clay filled squishy wholesale"
  ],
  "images": {
    "hero": "/images/products/caramel-pudding-building-block-clay-squishy/catalog-display.jpg"
  },
  "gallery": [
    {
      "id": "catalog-display",
      "src": "/images/products/caramel-pudding-building-block-clay-squishy/catalog-display.jpg",
      "label": "Catalog product and retail display"
    }
  ],
  "lastModified": "2026-11-15",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "sweet-corn-petroleum-jelly-filled-squishy",
  "name": "Sweet Corn Petroleum Jelly Filled Squishy",
  "category": "TPR + Building Block Clay / Wholesale",
  "tag": "Petroleum Jelly Fill · Retail Display",
  "note": "A yellow corn cob with molded kernel texture, packed in individual clear bags in a yellow countertop display. This food-shaped squeeze toy combines a TPR outer shell with building block clay and petroleum jelly filling, as confirmed for this catalog range. Compare the filled squeeze feel with a physical sample when choosing an assortment for your gift shop, novelty store or sensory-toy range. Individual clear bags and a yellow corn-themed countertop display are pictured. Confirm pieces per display and displays per shipping carton. Ask about the selected color, retail labels, display artwork and mixed-style order options. Send the quantity per style, destination country, packaging requirements and requested receiving date for a wholesale quotation. The minimum is 1,000 pieces per style. Confirm dimensions, unit weight, availability and dispatch timing for your order. The food shape is a non-edible toy. Approve the intended age grade, labeling and product-specific testing documentation for your destination market.",
  "seoTitle": "Sweet Corn Petroleum Jelly Filled Squishy Wholesale",
  "seoDescription": "Wholesale sweet corn petroleum jelly filled squishy with TPR shell, petroleum jelly fill and retail display packaging. Request samples, packing details and bulk pricing.",
  "alt": "A yellow corn cob with molded kernel texture, packed in individual clear bags in a yellow countertop display.",
  "keywords": [
    "corn squishy wholesale",
    "building block clay squishy",
    "petroleum jelly filled squishy",
    "TPR filled squishy toys",
    "food shaped squishy toys bulk",
    "clay filled squishy wholesale"
  ],
  "images": {
    "hero": "/images/products/sweet-corn-petroleum-jelly-filled-squishy/catalog-display.jpg"
  },
  "gallery": [
    {
      "id": "catalog-display",
      "src": "/images/products/sweet-corn-petroleum-jelly-filled-squishy/catalog-display.jpg",
      "label": "Catalog product and retail display"
    }
  ],
  "lastModified": "2026-11-15",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "grape-building-block-clay-squishy",
  "name": "Grape Building Block Clay Squishy",
  "category": "TPR + Building Block Clay / Wholesale",
  "tag": "Petroleum Jelly Fill · Retail Display",
  "note": "A purple grape bunch with rounded grape details and a green leaf, shown with individual clear display boxes in a fruit-themed countertop tray. This food-shaped squeeze toy combines a TPR outer shell with building block clay and petroleum jelly filling, as confirmed for this catalog range. Compare the filled squeeze feel with a physical sample when choosing an assortment for your gift shop, novelty store or sensory-toy range. Individual clear display boxes and a fruit-themed countertop tray are pictured. Confirm the final count, printed artwork and outer-carton details. Ask about the selected color, retail labels, display artwork and mixed-style order options. Send the quantity per style, destination country, packaging requirements and requested receiving date for a wholesale quotation. The minimum is 1,000 pieces per style. Confirm dimensions, unit weight, availability and dispatch timing for your order. The food shape is a non-edible toy. Approve the intended age grade, labeling and product-specific testing documentation for your destination market.",
  "seoTitle": "Grape Building Block Clay Squishy Wholesale",
  "seoDescription": "Wholesale grape building block clay squishy with TPR shell, petroleum jelly fill and retail display packaging. Request samples, packing details and bulk pricing.",
  "alt": "A purple grape bunch with rounded grape details and a green leaf, shown with individual clear display boxes in a fruit-themed countertop tray.",
  "keywords": [
    "grape squishy wholesale",
    "building block clay squishy",
    "petroleum jelly filled squishy",
    "TPR filled squishy toys",
    "food shaped squishy toys bulk",
    "clay filled squishy wholesale"
  ],
  "images": {
    "hero": "/images/products/grape-building-block-clay-squishy/catalog-display.jpg"
  },
  "gallery": [
    {
      "id": "catalog-display",
      "src": "/images/products/grape-building-block-clay-squishy/catalog-display.jpg",
      "label": "Catalog product and retail display"
    }
  ],
  "lastModified": "2026-11-15",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-shaped-foam-squishy-stress-balls",
  "name": "Custom Shaped Stress Balls & Foam Squishy Toys",
  "category": "Custom PU Foam / Character Shapes",
  "tag": "Custom Shapes · Colors & Logo",
  "customMaterial": "PU",
  "note": "Develop custom shaped stress balls and foam squishy toys from your original character artwork or product silhouette. These two appearance references show a white unicorn resting on a yellow crescent moon and a green cactus character in a terracotta-colored pot with a red flower. Select a theme or send your own design to review shape, dimensions, colors, facial details, logo placement and retail packaging. PU foam softness and slow-rise recovery are approved on a physical sample. For the crescent design, review the horn, legs, tail and raised details; for the cactus, review the flower and side projections together with the finished surface. The supplied photos show existing surface texture and creases, so agree the acceptable finish and handling criteria during sampling. Suitable project directions include brand promotional merchandise, character gift collections and wholesale novelty assortments. Send target dimensions, quantity per design and color, artwork, destination and packaging requirements for a quotation. Orders start at 1,000 pieces. Final size, weight, sampling cost, production schedule and market-specific testing scope are confirmed for the selected project.",
  "seoTitle": "Custom Shaped Stress Balls | Foam Squishy Toys",
  "seoDescription": "Custom shaped stress balls and PU foam squishy toys in unicorn moon, cactus or your own design. Customize colors, logos and packaging. Request a sample quote.",
  "alt": "White unicorn foam squishy toy resting on a yellow crescent moon with rainbow-colored details",
  "keywords": [
    "custom shaped stress balls",
    "foam squishy toys",
    "custom foam squishy toys",
    "PU foam stress toys",
    "unicorn moon squishy",
    "cactus squishy wholesale"
  ],
  "images": {
    "hero": "/images/products/custom-shaped-foam-squishy-stress-balls/unicorn-moon.png"
  },
  "gallery": [
    {
      "id": "unicorn-moon",
      "src": "/images/products/custom-shaped-foam-squishy-stress-balls/unicorn-moon.png",
      "label": "Unicorn and crescent moon · appearance reference"
    },
    {
      "id": "cactus",
      "src": "/images/products/custom-shaped-foam-squishy-stress-balls/cactus-flower.png",
      "label": "Flowering cactus in pot · appearance reference"
    }
  ],
  "lastModified": "2026-11-09",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-plush-slow-rise-pu-foam-squishy",
  "name": "Custom Plush Squishy Characters with Slow-Rise PU Foam",
  "category": "Custom Plush / Slow-Rise Foam Characters",
  "tag": "Soft Plush Shell · Slow-Rise PU Foam Core",
  "note": "Develop custom plush squishy characters with a soft plush fabric shell and a slow-rise polyurethane (PU) foam core. The green and tan character photos show two individual design references. The English lineup illustration shows other styling directions, including ears, bows, face details and optional keyring attachments. Choose a character shape, fabric color and texture, facial details and accessories for your project. The plush surface and foam core can feel different depending on the design, so request a physical sample to approve the softness, squeeze recovery, seams and finish together. For a keychain or bag charm version, confirm the attachment type and how it connects to the plush shell. Send your original or authorized artwork, target dimensions, quantity per design, packing needs and destination for a wholesale quotation.",
  "seoTitle": "Custom Plush Squishy Toys | Slow-Rise PU Foam Core",
  "seoDescription": "Custom plush squishy characters with a soft fabric shell and slow-rise PU foam core. Explore fabric, face and keyring options and request a sample quote.",
  "alt": "Green custom squishy character reference with a soft plush fabric surround and a smooth green face",
  "keywords": [
    "custom plush squishy",
    "plush squishy with foam core",
    "slow rise plush squishy",
    "PU foam plush doll",
    "custom plush squishy keychain",
    "plush foam character toys wholesale"
  ],
  "images": {
    "hero": "/images/products/custom-plush-slow-rise-pu-foam-squishy/green-character.webp"
  },
  "gallery": [
    {
      "id": "green",
      "src": "/images/products/custom-plush-slow-rise-pu-foam-squishy/green-character.webp",
      "label": "Green character · plush fabric and face details"
    },
    {
      "id": "tan",
      "src": "/images/products/custom-plush-slow-rise-pu-foam-squishy/tan-character.webp",
      "label": "Tan character · pink bow and plush trim"
    },
    {
      "id": "lineup",
      "src": "/images/products/custom-plush-slow-rise-pu-foam-squishy/english-style-reference.webp",
      "label": "English style illustration · character and keyring options"
    }
  ],
  "lastModified": "2026-11-06",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "plush"
},
{
  "slug": "custom-pu-airplane-stress-ball",
  "name": "Custom Airplane Stress Balls with Logo",
  "category": "Custom PU Foam / Airplane Stress Toys",
  "tag": "Custom Aircraft Shapes · Logo & Colors",
  "customMaterial": "PU",
  "note": "Create a custom airplane stress ball for aviation promotions, travel campaigns or transport-themed gift ranges. Choose the red-tail plane with gray wings or the rounded white aircraft with blue windows as your starting reference. These are separate design directions. Send your target length, wingspan and height, then mark the preferred logo position on a top or side view. We review the artwork area, colors, softness and packaging before sampling. MOQ is 1,000 pieces per shape and per color. Ask for the same aircraft and packing at each quantity you want quoted, with any mold or sample charges identified separately. Approve the wing and tail construction, decoration and squeeze response on a physical sample. The airport scene is a presentation reference, not a scale photograph or airline endorsement. These foam squeeze toys are not designed to fly or provide calibrated grip-training resistance.",
  "seoTitle": "Custom Airplane Stress Balls with Logo | PU Foam Toys",
  "seoDescription": "Custom PU airplane stress balls for aviation gifts. Compare two aircraft styles, mark your logo position and request a quote from 1,000 pieces per shape and color.",
  "alt": "White PU airplane squeeze-toy reference with gray wings, printed windows and a red tail",
  "keywords": [
    "airplane stress ball",
    "airplane stress toy",
    "custom airplane stress balls with logo",
    "airplane stress balls wholesale",
    "PU foam airplane toy",
    "aviation promotional gifts"
  ],
  "images": {
    "hero": "/images/products/custom-pu-airplane-stress-ball/red-tail-airplane.png"
  },
  "gallery": [
    {
      "id": "red-tail",
      "src": "/images/products/custom-pu-airplane-stress-ball/red-tail-airplane.png",
      "label": "Red-tail airplane · gray-wing style reference"
    },
    {
      "id": "rounded-plane",
      "src": "/images/products/custom-pu-airplane-stress-ball/rounded-airplane-scene.png",
      "label": "Rounded airplane · airport presentation reference"
    }
  ],
  "lastModified": "2026-12-02",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-pu-foam-realistic-fruit-squishy",
  "name": "Custom PU Foam Realistic Fruit Squishy Toys",
  "category": "Custom PU Squishy / Realistic Fruit",
  "tag": "Strawberry Reference · Custom Fruit Shapes",
  "customMaterial": "PU",
  "note": "Develop custom PU foam realistic fruit squishy toys for wholesale gift ranges, novelty assortments and promotional projects. The supplied photos show a red strawberry with molded seed texture and green leaf details, plus a hand-squeeze demonstration of the strawberry design. Use this strawberry as a visual reference when discussing fruit shapes, dimensions, colors, surface details and your preferred foam hardness or softness. Request a physical sample to review the size, unit weight, compression, recovery response and painted finish. Other fruit designs are developed against your approved brief; the photos do not represent a fixed multi-fruit assortment. Send your reference artwork, quantity per shape and color, target dimensions, destination and packing requirements for a quotation. Optional logo work, scent and retail packaging are reviewed for the project. These are fruit-shaped foam squeeze toys, not edible fruit; final material specification, age grading, testing scope and timing are confirmed for the selected item.",
  "seoTitle": "Custom PU Foam Fruit Squishy | Realistic Strawberry Toys",
  "seoDescription": "Wholesale custom PU foam realistic fruit squishy toys, shown with strawberry texture and squeeze demonstration. Request custom shapes, samples and packing details.",
  "alt": "Two red strawberry-shaped PU foam squishy toys with molded seed texture and green leaves",
  "keywords": [
    "custom PU foam fruit squishy",
    "realistic fruit squishy wholesale",
    "strawberry squishy toy",
    "PU foam strawberry",
    "custom fruit stress toy",
    "fruit squeeze toys manufacturer"
  ],
  "images": {
    "hero": "/images/products/custom-pu-foam-realistic-fruit-squishy/strawberry-reference.png"
  },
  "gallery": [
    {
      "id": "appearance",
      "src": "/images/products/custom-pu-foam-realistic-fruit-squishy/strawberry-reference.png",
      "label": "Strawberry design reference · seed texture and green leaves"
    },
    {
      "id": "squeeze",
      "src": "/images/products/custom-pu-foam-realistic-fruit-squishy/strawberry-squeeze.png",
      "label": "Hand-squeeze demonstration · strawberry style"
    }
  ],
  "lastModified": "2026-11-03",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-pu-capsule-blind-box-squishy-series",
  "name": "Custom PU Capsule Blind Box Squishy Series",
  "category": "Custom PU Squishy / Capsule Blind Boxes",
  "tag": "Bear Bread · Fruit · Ocean Series",
  "customMaterial": "PU",
  "note": "Create a themed capsule blind box collection with custom PU foam squishy toys, egg-shaped capsules and coordinated counter displays. The supplied series references show bear bread characters, fruit characters and ocean animals. Bear bread designs include bun and toast shapes; the fruit range includes citrus, mango, avocado, apple, strawberry and cherry-inspired characters; the ocean range includes squid, sharks and whale shark-inspired designs. Choose a series direction or develop your own authorized character artwork, colors and foam feel through sampling. Capsule shells, printed wraps, assortment configuration and counter-display artwork are reviewed as a complete packaging project. The English images are localized presentation references based on the supplied artwork; final toy details, capsule fit and printed packaging are approved on physical samples. Confirm capsule dimensions and dispensing compatibility separately before planning vending-machine use. Send quantities per design and color, target market, packaging brief and destination for a quotation. Toy dimensions, recovery response, scent options, capsule count, assortment ratios, any random packing and production schedule are confirmed for the order. These are novelty toys, not food.",
  "seoTitle": "Custom PU Capsule Squishy | Blind Box Toy Series",
  "seoDescription": "Custom PU capsule blind box squishies in bear bread, fruit and ocean themes. Develop toy designs, egg capsules and counter displays with sample approval.",
  "alt": "English presentation reference of bear bread PU squishy toys with egg capsules and a themed counter display",
  "keywords": [
    "custom PU capsule squishy",
    "squishy blind box series",
    "capsule squishy toys wholesale",
    "egg capsule squishy toys",
    "custom blind box toys",
    "fruit animal PU squishy assortment"
  ],
  "images": {
    "hero": "/images/products/custom-pu-capsule-blind-box-squishy-series/bear-bread-series.webp"
  },
  "gallery": [
    {
      "id": "bear-bread",
      "src": "/images/products/custom-pu-capsule-blind-box-squishy-series/bear-bread-series.webp",
      "label": "Bear bread series · English presentation reference"
    },
    {
      "id": "fruit",
      "src": "/images/products/custom-pu-capsule-blind-box-squishy-series/fruit-series.webp",
      "label": "Fruit character series · English presentation reference"
    },
    {
      "id": "ocean",
      "src": "/images/products/custom-pu-capsule-blind-box-squishy-series/ocean-series.webp",
      "label": "Ocean animal series · English presentation reference"
    }
  ],
  "lastModified": "2026-11-03",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-pu-foam-vehicle-squishy",
  "name": "Custom PU Foam Vehicle Squishy Toys",
  "category": "Custom PU Foam / Vehicle Shapes",
  "tag": "Custom Cars & Trucks · PU Foam",
  "customMaterial": "PU",
  "note": "Develop custom PU foam vehicle-shaped squeeze toys for promotional merchandise, transport-themed gift collections and novelty toy assortments. The supplied references show a blue open-top sports car design and a black box truck with an orange cab. Use these as separate vehicle-style references when discussing your own car, truck or transport design. Customize the silhouette, dimensions, body colors, printed details, logo placement, foam hardness or softness and packaging according to the approved sample. Vehicle windows, wheels and body details describe the appearance; rolling wheels, working axles or other mechanical functions are not assumed. Request a physical sample to check the squeeze response, recovery, painted finish and fine details. Send your vehicle artwork or drawings, dimensions, quantity per design and color, destination and packing requirements for a quotation. Final size, weight, construction, testing scope and delivery schedule are confirmed for the selected project.",
  "seoTitle": "Custom PU Foam Vehicle Squishy | Car & Truck Toys",
  "seoDescription": "Custom PU foam car and truck squishy toys with vehicle shapes, colors, logos and packaging. Review sports car and box truck references and request a sample.",
  "alt": "Blue open-top sports car design reference with red wheel details for a custom PU foam vehicle squishy",
  "keywords": [
    "custom PU foam vehicle",
    "car squishy toy",
    "truck squishy toy",
    "custom vehicle stress toy",
    "PU foam car toy manufacturer",
    "promotional vehicle squeeze toys"
  ],
  "images": {
    "hero": "/images/products/custom-pu-foam-vehicle-squishy/sports-car-reference.png"
  },
  "gallery": [
    {
      "id": "sports-car",
      "src": "/images/products/custom-pu-foam-vehicle-squishy/sports-car-reference.png",
      "label": "Sports car design reference · blue body and red wheel details"
    },
    {
      "id": "box-truck",
      "src": "/images/products/custom-pu-foam-vehicle-squishy/box-truck-reference.png",
      "label": "Box truck style reference · orange cab and black cargo body"
    }
  ],
  "lastModified": "2026-11-03",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "pu-coffee-cola-cup-slow-rising-squishy",
  "name": "PU Slow-Rising Coffee & Cola Cup Squishy Toys",
  "category": "PU Squishy / Drink Cup Toys",
  "tag": "Drink Cup Shapes · Slow-Rising PU",
  "note": "Add drink-inspired squeeze toys to your novelty and gift assortment with these PU slow-rising coffee and cola cup squishies. The supplied photos show two separate styles: a pink cup with a whipped-cream-style top and purple straw detail, and a blue takeaway cup with a black lid. The cup, lid and topping features form the toy design. These are cup-shaped foam toys, not drink containers. Request a sample to review the squeeze feel, recovery speed, size, unit weight and surface finish of your selected style. Send your preferred cup style, required quantity, destination and packaging needs for a wholesale quotation. Orders start at 1,000 pieces. Available colors, material specification, packing and delivery timing are confirmed for the selected item. Any logo, color or packaging changes are reviewed before confirmation.",
  "seoTitle": "PU Coffee & Cola Cup Squishy | Slow-Rising Drink Toys",
  "seoDescription": "PU slow-rising coffee and cola cup squishy toys in pink whipped-top and blue takeaway styles. Request samples, dimensions, packing and a wholesale quote.",
  "alt": "Pink PU drink cup squishy with a white whipped-cream-style top and purple straw detail",
  "keywords": [
    "coffee cup squishy",
    "cola cup squishy",
    "PU slow rising squishy",
    "drink cup squishy wholesale",
    "takeaway cup squeeze toy",
    "coffee cup stress toy"
  ],
  "images": {
    "hero": "/images/products/pu-coffee-cola-cup-slow-rising-squishy/pink-whipped-cup.png"
  },
  "gallery": [
    {
      "id": "pink-cup",
      "src": "/images/products/pu-coffee-cola-cup-slow-rising-squishy/pink-whipped-cup.png",
      "label": "Pink cup · whipped-cream-style top and straw detail"
    },
    {
      "id": "blue-cup",
      "src": "/images/products/pu-coffee-cola-cup-slow-rising-squishy/blue-takeaway-cup.png",
      "label": "Blue takeaway cup · black lid design"
    }
  ],
  "lastModified": "2026-11-03",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-football-player-slow-rising-squishy",
  "name": "Custom Mascot Stress Balls – Football Player PU Squishy",
  "category": "Custom PU Squishy / Sports Character",
  "tag": "Custom Athlete Design · PU Foam",
  "customMaterial": "PU",
  "note": "Create a slow-rising PU football mascot with your own jersey number, colors and expression. This AI-generated concept shows a smiling quarterback in a teal No. 17 jersey holding a football against his side. Send your authorized artwork, target size and quantity for a quote. Review the grip, painted details and foam recovery on a physical sample before production.",
  "seoTitle": "Custom Football Player Stress Balls | Team Mascot Squishies",
  "seoDescription": "Plan custom football player squishies in slow-rising PU foam for sports clubs. Compare home and away jerseys, team numbers and packaging from 1,000 per shape and color.",
  "alt": "Smiling football player squishy concept with short brown hair, a teal number 17 jersey and a football under one arm",
  "keywords": [
    "custom mascot stress balls",
    "custom character stress balls",
    "football player stress toy",
    "custom PU foam mascot",
    "slow rising football squishy",
    "sports promotional gifts"
  ],
  "images": {
    "hero": "/images/products/custom-football-player-slow-rising-squishy/teal-quarterback-17.png"
  },
  "gallery": [
    {
      "id": "mascot",
      "src": "/images/products/custom-football-player-slow-rising-squishy/teal-quarterback-17.png",
      "label": "AI-generated quarterback concept in teal and gold"
    }
  ],
  "referenceSize": "Custom size confirmed on the approved sample",
  "lastModified": "2026-12-26",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  slug: "cat-soft-rubber-squishy-toys",
  name: "Cute Cat Soft Rubber Squishy Toys",
  category: "Cat Squishy / Wholesale Squeeze Toys",
  tag: "Three Styles · Wholesale Inquiries",
  note: "Bring expressive kitten characters to your squeeze-toy and gift collection. These soft rubber cat squishy toys are presented in three distinct styles: an orange-and-white kitten in a flower-decorated basket with a pink bow, an orange tabby with a lace collar and mint bow, and a pink fantasy kitten with decorative tails. Compare the facial details, colors and accessory presentation to select the right style for your assortment. Request samples to review the squeeze feel, finish and selected model. Send your preferred style, quantity, destination and packaging requirements for a wholesale quotation. Orders start at 1,000 pieces. Dimensions, material specification, included accessories and delivery timing are confirmed for the selected item.",
  seoTitle: "Cat Squishy Toys Wholesale | Soft Rubber Kitten Gifts",
  seoDescription: "Explore cute soft rubber cat squishy toys in basket, lace-collar and fantasy-tail styles. Request samples, packing details and a wholesale quotation.",
  alt: "Orange-and-white cat squishy toy with a pink bow in a flower-decorated cream basket",
  keywords: ["cat squishy toys", "cat squishy wholesale", "soft rubber cat squishy", "cute kitten squeeze toy", "cat stress relief toy", "animal squishy gifts"],
  images: { hero: "/images/products/cat-soft-rubber-squishy-toys/basket-style.webp" },
  gallery: [
    { id: "basket", src: "/images/products/cat-soft-rubber-squishy-toys/basket-style.webp", label: "Basket style · pink bow" },
    { id: "lace-collar", src: "/images/products/cat-soft-rubber-squishy-toys/lace-collar-style.webp", label: "Lace collar style · mint bow" },
    { id: "fantasy-tail", src: "/images/products/cat-soft-rubber-squishy-toys/fantasy-tail-style.webp", label: "Fantasy tail style · pink kitten" },
  ],
  lastModified: "2026-10-31",
  featured: true,
  detailsOnRequest: true,
  filterGroup: "squishy",
},
{
  "slug": "silicone-mushroom-night-light-squishy",
  "name": "Mushroom Silicone Night Light Squishy — USB Rechargeable",
  "category": "Silicone Night Light / Mushroom Lamp",
  "tag": "USB Rechargeable · MOQ 1,000",
  "note": "Add a soft-touch mushroom lamp to your bedside, bedroom or dorm-room gift range. This silicone night light squishy combines a squeezable silicone touch surface with USB charging, tap control and a timer function, as specified for this product range. The supplied style references show a mushroom-house design, a red-cap character and a seated beige mushroom. Select the exact model and confirm its controls, timer setting, light appearance and included accessories before ordering. Squishy describes the tactile silicone surface; confirm the feel on the selected lamp sample. MOQ is 1,000 pieces for this lamp listing. Allocation across models and colors, availability, packaging and delivery timing are confirmed in the quotation. Send your preferred reference, quantity, destination market and required arrival date for a model-specific offer. Battery capacity, charging connector, dimensions, brightness settings and timer duration are supplied with the confirmed model specification. Electrical, battery and destination-market documentation must match the selected finished lamp; no product-specific certification or waterproof claim is made here.",
  "seoTitle": "Silicone Night Light Squishy | USB Mushroom Lamp",
  "seoDescription": "Mushroom silicone night light squishy with USB charging, tap control and timer. Cute bedroom, bedside and dorm-room gift styles. Wholesale MOQ 1,000 pieces.",
  "alt": "Warm glowing mushroom-house silicone night light style reference with a small decorative rabbit figure",
  "keywords": [
    "silicone night light squishy",
    "mushroom silicone night light",
    "USB rechargeable mushroom lamp",
    "tap control silicone night light",
    "mushroom bedside lamp wholesale",
    "silicone night light wholesale"
  ],
  "images": {
    "hero": "/images/products/silicone-mushroom-night-light-squishy-house.webp"
  },
  "gallery": [
    {
      "id": "mushroom-house",
      "src": "/images/products/silicone-mushroom-night-light-squishy-house.webp",
      "label": "Supplied mushroom-house style reference · confirm the selected model specification"
    },
    {
      "id": "red-cap",
      "src": "/images/products/silicone-mushroom-night-light-squishy-red.webp",
      "label": "Supplied red-cap character style reference"
    },
    {
      "id": "beige-mushroom",
      "src": "/images/products/silicone-mushroom-night-light-squishy-beige.webp",
      "label": "Supplied seated beige mushroom style reference"
    }
  ],
  "lastModified": "2026-10-29",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "emotional-gifts"
},
{
  "slug": "custom-pu-cosmetic-tube-squishy-keychain",
  "name": "Custom PU Slow-Rising Cosmetic Tube Squishy Keychain",
  "category": "PU Squishy Keychain / Cosmetic Tube OEM",
  "tag": "Custom Logo & Patterns · PU Foam",
  "customMaterial": "PU",
  "note": "Create a PU foam slow-rising squishy keychain in a cosmetic tube shape, customized with your brand logo, patterns and colors. Develop original silhouettes, dimensions, artwork placement, softness or hardness, optional fragrance and branded packaging for beauty-brand merchandise, gift-with-purchase programs and promotional collections. The supplied blue tube and gold-tone chain/clasp visual is a design and appearance reference; final printing, fittings, attachment construction and squeeze response are approved on a physical sample. This is a PU foam novelty toy and decorative accessory. Cosmetic wording, ingredient names and capacity markings in the reference are artwork only and do not describe toy contents or a working cosmetic container. MOQ is 1,000 pieces per shape and per color; one shape in two colors starts at 2,000 pieces. Send your artwork for design review, 3D rendering, sampling and sample shipment for approval. PU sampling takes 12–15 days; bulk production takes 25–30 days after sample approval. Buyer approval, revisions and freight transit are separate. Confirm dimensions, logo readability, surface finish, recovery and the keychain connection on the finished packed sample.",
  "seoTitle": "Custom PU Cosmetic Tube Squishy Keychain | Logo Printing",
  "seoDescription": "Custom PU slow-rising cosmetic tube squishy keychains with your brand logo, patterns, colors and packaging. Factory OEM, MOQ 1,000 per shape and color.",
  "alt": "Blue cosmetic tube shaped PU squishy keychain design reference with custom gold-colored branding, chain and clasp",
  "keywords": [
    "custom PU squishy keychain",
    "cosmetic tube squishy keychain",
    "custom logo squishy keychain",
    "slow rising foam keychain",
    "custom squishy toys manufacturer",
    "promotional squishy keychain wholesale"
  ],
  "images": {
    "hero": "/images/products/custom-pu-cosmetic-tube-squishy-keychain.webp"
  },
  "gallery": [
    {
      "id": "design-reference",
      "src": "/images/products/custom-pu-cosmetic-tube-squishy-keychain.webp",
      "label": "Supplied design reference · final appearance and performance subject to sample approval"
    }
  ],
  "lastModified": "2026-10-29",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-food-grade-silicone-squishy",
  "name": "Custom Food-Grade Silicone Squishy Toys — Original Shape OEM",
  "category": "Custom Silicone Squishy / OEM",
  "tag": "Food-Grade Silicone · MOQ 1,000",
  "note": "Develop custom silicone squishy toys with food-grade silicone specified for your project, original molded shapes and branded packaging. The supplied examples show a pink rabbit, a penguin and a colorful mini bus in individual presentation bags. Customize your own character, animal, food or vehicle silhouette, dimensions, surface texture, colors, facial artwork and logo placement after design review. MOQ is 1,000 pieces; confirm the quantity allocation by design and color in your quotation. Send your artwork, preferred size, target squeeze feel, quantity, packaging and destination market for feasibility review, rendering, sampling and physical sample approval. Material selection and responsible packaging are part of the development brief: confirm the exact silicone specification and supporting material documentation, and request packaging options with less unnecessary material where suitable. Food-grade describes the specified silicone material; the finished toy, colorants, decorations, accessories and packaging must be reviewed for their intended use and destination market. Product-specific safety testing and age grading are confirmed before supply. Agree on the squeeze feel, finish, cleaning instructions and durability checks against an approved sample. Sampling and bulk-production schedules are quoted for the final silicone design and packing requirements.",
  "seoTitle": "Custom Silicone Squishy Toys | Food-Grade Silicone OEM",
  "seoDescription": "Custom food-grade silicone squishy toys with original shapes, colors, textures, logo and packaging. Rabbit, penguin and vehicle examples. MOQ 1,000 pieces.",
  "alt": "Pink rabbit silicone squishy reference in an individual clear presentation bag",
  "keywords": [
    "custom silicone squishy toys",
    "food grade silicone squishy manufacturer",
    "custom shape silicone stress toy",
    "silicone squeeze toy OEM",
    "silicone squishy wholesale"
  ],
  "images": {
    "hero": "/images/products/custom-food-grade-silicone-squishy-rabbit.webp"
  },
  "gallery": [
    {
      "id": "rabbit",
      "src": "/images/products/custom-food-grade-silicone-squishy-rabbit.webp",
      "label": "Supplied rabbit silicone squishy reference"
    },
    {
      "id": "penguin",
      "src": "/images/products/custom-food-grade-silicone-squishy-penguin.webp",
      "label": "Supplied penguin shape and individual packaging reference"
    },
    {
      "id": "bus",
      "src": "/images/products/custom-food-grade-silicone-squishy-bus.webp",
      "label": "Supplied mini bus shape and presentation packaging reference"
    }
  ],
  "lastModified": "2026-10-24",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-tpr-squishy-3d-accessories",
  "name": "Custom TPR Jelly Squishy with 3D Accessories",
  "category": "TPR Filled Squishy / Custom 3D Accessories",
  "tag": "Petroleum Jelly Filling · MOQ 1,000",
  "note": "Source custom TPR jelly squishy toys with a soft TPR exterior, petroleum jelly filling and custom 3D-shaped accessories. Develop original dinosaur, rabbit, panda or brand-specific accessory designs for sensory toy assortments, promotional gifts and private-label collections. Select an available outer-body mold, then specify colors, logo printing, hand feel, 3D accessory artwork and branded packaging. The supplied visuals show apple-style and rounded cube directions; accessory position, attachment and final construction are confirmed against an approved physical sample. The factory photo shows colorful cube-style samples with character accessories. MOQ for this product is 1,000 pieces. Confirm the quantity split by accessory design and color with your quotation. Send artwork or a 3D reference, preferred outer mold, target quantity and packaging requirements for feasibility review, rendering, sampling and sample shipment for approval. The exact sample and bulk schedule is confirmed for the selected accessory design and construction. This is a sensory squeeze toy; petroleum jelly describes the filling, not a skincare function. Product-specific dimensions, accessory material, durability checks and destination-market testing are confirmed during development.",
  "seoTitle": "Custom TPR Squishy with 3D Accessories | MOQ 1,000",
  "seoDescription": "Custom TPR jelly squishy toys with petroleum jelly filling and bespoke 3D accessories. Existing outer molds, logo, colors and packaging. MOQ 1,000 pieces.",
  "alt": "TPR squishy reference assortment with transparent apple-style bodies and dinosaur rabbit and panda accessories",
  "keywords": [
    "custom TPR squishy with 3D accessories",
    "petroleum jelly filled squishy",
    "custom dinosaur squishy",
    "custom jelly squishy manufacturer",
    "TPR squishy wholesale bulk"
  ],
  "images": {
    "hero": "/images/products/custom-tpr-squishy-3d-accessories-assortment.webp"
  },
  "gallery": [
    {
      "id": "assortment",
      "src": "/images/products/custom-tpr-squishy-3d-accessories-assortment.webp",
      "label": "Supplied appearance reference · accessory assortment"
    },
    {
      "id": "dinosaur",
      "src": "/images/products/custom-tpr-squishy-3d-accessories-dinosaur.webp",
      "label": "Supplied dinosaur-filled cube reference"
    },
    {
      "id": "factory",
      "src": "/images/products/custom-tpr-squishy-3d-accessories-factory.webp",
      "label": "Factory sample photo · colored cubes and character accessories"
    }
  ],
  "video": "/images/products/custom-tpr-squishy-3d-accessories-demo.mp4",
  "videoUploadDate": "2026-10-23T10:00:00+08:00",
  "lastModified": "2026-10-23",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  slug: "custom-pu-cruise-ship-squishy",
  name: "Custom PU Cruise Ship Squishy — Slow-Rising Souvenir Toy",
  customMaterial: "PU",
  category: "Custom PU Vehicle Squishy / OEM",
  tag: "Cruise Ship · Custom Design Concept",
  note: "Develop a custom PU cruise ship squishy for travel souvenirs, nautical gift collections and branded promotional merchandise. This design concept illustrates a white multi-deck ship with blue windows, a blue funnel and flowing blue and turquoise hull graphics. Customize the ship silhouette, deck details, dimensions, colors, logo placement, painted artwork, softness or hardness, optional scent and branded packaging. A smooth, soft slow-rising feel is a development target to approve on a physical sample; exact recovery time and surface durability are confirmed through sampling. The supplied image is a design rendering, including the squeeze illustration and rear view, rather than a finished production sample or measured performance result. Your project uses buyer-approved artwork and branding. MOQ is 1,000 pieces per shape and per color; one shape in two colors starts at 2,000 pieces. Send your artwork for 3D rendering, sampling and sample shipment for approval before bulk production. Sampling takes 12–15 days and bulk production takes 25–30 days, excluding revisions, approval, sample delivery and freight transit. Request a factory quotation with your preferred ship design, quantity per color, destination market and packaging brief.",
  seoTitle: "Custom PU Cruise Ship Squishy | OEM Toy Manufacturer",
  seoDescription: "Custom PU cruise ship squishy toys for souvenir and promotional programs. Customize shape, colors, logo, softness and packaging. MOQ 1,000 per shape and color.",
  alt: "Design rendering of a custom white PU cruise ship squishy with blue decks and turquoise wave artwork, with illustrated squeeze and rear views",
  keywords: ["custom cruise ship squishy", "PU cruise ship squishy manufacturer", "custom ship stress toy", "slow rising boat squishy", "custom souvenir squishy toys", "custom fidget toys wholesale bulk"],
  images: { hero: "/images/products/custom-pu-cruise-ship-squishy-concept.webp" },
  gallery: [{ id: "concept", src: "/images/products/custom-pu-cruise-ship-squishy-concept.webp", label: "Design concept · squeeze and rear views are illustrations; final finish by approved sample" }],
  lastModified: "2026-10-22",
  featured: true,
  detailsOnRequest: true,
  filterGroup: "squishy"
},
{
  "slug": "custom-food-squishy-fidget-toys",
  "name": "Custom Fast Food Squishies – Burger, Fries & Soda Set",
  "customMaterial": "PU",
  "category": "Slow-Rising PU Foam / Wholesale",
  "tag": "Three-piece combo",
  "note": "Build a set of slow-rising PU foam toys with a smiling burger, a carton of fries and a soda can. For 1,000 complete sets in one colorway per shape, request 1,000 of each design, or 3,000 toys in total. The photo shows individual boxes in a counter display. Ask for a separate quote to pack all three toys together.",
  "seoTitle": "Fast Food Squishies | Burger, Fries & Soda Sets",
  "seoDescription": "Order custom PU fast food squishies in bulk. Get a quote for burger, fries and soda toys in individual boxes or a three-piece set. MOQ 1,000 per shape and color.",
  "alt": "Smiling burger, green soda can and fries in a blue carton among other PU food squishies on a boxed counter display",
  "keywords": [
    "fast food squishies",
    "burger squishy",
    "french fries squishy",
    "soda can squishy",
    "custom food squishy fidget toys",
    "food squishy manufacturer",
    "wholesale food squishies",
    "food squishy blind bags"
  ],
  "images": {
    "hero": "/images/products/custom-food-squishy-fidget-toys.png"
  },
  "gallery": [
    {
      "id": "hero",
      "src": "/images/products/custom-food-squishy-fidget-toys.png",
      "label": "Boxed food squishies on a counter display"
    }
  ],
  "lastModified": "2026-12-13",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-pu-octopus-squishy",
  "name": "Custom PU Octopus Slow-Rising Squishy Toy",
  "customMaterial": "PU",
  "category": "Custom PU Animal Squishy / OEM",
  "tag": "Ocean Animal · Custom Faces & Colors",
  "note": "Develop custom PU octopus squishy toys for ocean-animal collections, novelty gifts and branded sensory assortments. The supplied product images show a purple octopus with large round eyes, rosy cheeks, rounded tentacles, a pink base and a glossy-looking painted finish. Customize the original body shape, dimensions, facial expression, colors, softness or hardness, slow-rising recovery feel, optional scent, logo details and branded packaging. Surface appearance and recovery are confirmed against an approved physical sample. MOQ is 1,000 pieces per shape and per color; one shape in two colors starts at 2,000 pieces. Send your artwork for 3D rendering, sampling and sample shipment for approval. Sampling takes 12–15 days and bulk production takes 25–30 days, with sample delivery, approval and freight transit separate. These are non-edible PU squeeze toys. Intended age grade and testing requirements are confirmed for the destination market before supply.",
  "seoTitle": "Custom PU Octopus Squishy | Slow-Rising Toy Manufacturer",
  "seoDescription": "Custom PU octopus slow-rising squishy toys with original shapes, faces, colors, softness, scent and branded packaging. MOQ 1,000 per shape and color. Get a factory quote.",
  "alt": "Purple PU octopus squishy with large round eyes rosy cheeks rounded tentacles and a pink base",
  "keywords": [
    "custom octopus squishy",
    "PU octopus squishy manufacturer",
    "slow rising octopus squishy wholesale",
    "custom ocean animal squishy",
    "private label PU animal toys"
  ],
  "images": {
    "hero": "/images/products/custom-pu-octopus-squishy-hero.png",
    "detail": "/images/products/custom-pu-octopus-squishy-detail.png"
  },
  "gallery": [
    {
      "id": "hero",
      "src": "/images/products/custom-pu-octopus-squishy-hero.png",
      "label": "Supplied purple octopus product image"
    },
    {
      "id": "detail",
      "src": "/images/products/custom-pu-octopus-squishy-detail.png",
      "label": "Supplied octopus finish and feature reference"
    }
  ],
  "lastModified": "2026-10-14",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-tpr-tube-squishy",
  "name": "Custom TPR Tube Squishy Toy",
  "customMaterial": "TPR",
  "category": "Custom TPR Squishy / OEM",
  "tag": "Squeeze Tube · Custom Logo & Colors",
  "note": "Customize our existing toothpaste-style TPR squeeze toy with your logo, colors, hand feel and retail packaging. The photos show translucent red, green, yellow and blue tubes with glitter and decorative pieces. Watch the squeeze video to see how the tube flexes. Share your preferred color and quantity per color for a quote. We’ll confirm the available inserts, filling, dimensions and feel on a sample. Allow 12–15 days for sampling and 25–30 days for production after sample approval, plus delivery and freight time. Reference prints illustrate placement only. This is a non-edible toy.",
  "seoTitle": "Custom TPR Tube Squishy | Squeeze Toy Manufacturer",
  "seoDescription": "Custom TPR squeeze-tube squishy toys using existing molds. Customize colors, logo, hand feel and packaging. MOQ 1,000 per shape and color. Request a factory quote.",
  "alt": "Transparent red green yellow and blue TPR tube squishy toys with glitter decorative inserts and caps",
  "keywords": [
    "custom TPR tube squishy",
    "toothpaste tube squishy manufacturer",
    "custom squeeze tube toy",
    "private label TPR squishy",
    "custom logo squeeze toy"
  ],
  "images": {
    "hero": "/images/products/custom-tpr-tube-squishy-assortment.png",
    "detail": "/images/products/custom-tpr-tube-squishy-squeeze.png"
  },
  "gallery": [
    {
      "id": "hero",
      "src": "/images/products/custom-tpr-tube-squishy-assortment.png",
      "label": "Actual tube squishy color assortment"
    },
    {
      "id": "squeeze",
      "src": "/images/products/custom-tpr-tube-squishy-squeeze.png",
      "label": "Actual hand-pressed sample reference"
    }
  ],
  "video": "/images/products/custom-tpr-tube-squishy-demo.mp4",
  "videoUploadDate": "2026-10-14T11:00:00+08:00",
  "lastModified": "2026-12-28",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-croissant-squishy",
  "name": "Custom Croissant Squishy — Realistic PU Bakery Toy",
  "customMaterial": "PU",
  "category": "Custom PU Food Squishy / OEM",
  "tag": "Bakery Texture · Custom Scent",
  "note": "Create a custom croissant squishy in PU with layered bakery texture, golden toasted shading and a soft slow-rising squeeze feel. The supplied reference photos show a plain croissant-style design and a hand-pressed view. Optional chocolate-drizzle decoration, custom scent, colors, dimensions, logo printing and branded packaging can be developed for your project; these options are confirmed on the approved sample. MOQ is 1,000 pieces per shape and per color. Send your artwork for 3D rendering, sampling and sample shipment. Sampling takes 12–15 days and bulk production takes 25–30 days, with sample delivery and freight transit separate. This is a non-edible squeeze toy for bakery-themed retail, gift and promotional collections.",
  "seoTitle": "Custom Croissant Squishy | PU OEM Manufacturer",
  "seoDescription": "Custom PU croissant squishy with realistic bakery texture, optional chocolate drizzle, scent, logo and packaging. MOQ 1,000 per shape and color. Request an OEM quote.",
  "alt": "Golden croissant-shaped PU squishy with layered bakery texture held in a hand",
  "keywords": [
    "custom croissant squishy",
    "croissant squishy manufacturer",
    "PU croissant squishy wholesale",
    "custom bakery squishy",
    "slow rising croissant squishy",
    "private label bread squishy"
  ],
  "images": {
    "hero": "/images/products/custom-croissant-squishy/hero.jpg"
  },
  "gallery": [
    {
      "id": "hero",
      "src": "/images/products/custom-croissant-squishy/hero.jpg",
      "label": "Golden toasted croissant reference"
    },
    {
      "id": "squeeze",
      "src": "/images/products/custom-croissant-squishy/squeeze.jpg",
      "label": "Hand-pressed shape demonstration"
    },
    {
      "id": "texture",
      "src": "/images/products/custom-croissant-squishy/texture.jpg",
      "label": "Layered bakery texture reference"
    }
  ],
  "lastModified": "2026-10-09",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-crunchy-butter-squishy",
  "name": "Custom Crunchy Butter Squishy — TPR Block-Filled Toy",
  "customMaterial": "TPR",
  "category": "Custom TPR Squishy / OEM",
  "tag": "Butter Bar · Crunchy Block Filling",
  "note": "Create a custom crunchy butter squishy with a soft TPR exterior and building-block filling that moves as the bar is squeezed. The combination produces a crunchy, crackling sound for an ASMR-style sensory experience. The supplied photos and demonstration video show the butter-stick design in pastel colors. Customize body colors, printed artwork and the internal block or plastic-piece design for your brand. Confirm the squeeze feel, sound, dimensions and finish with a physical sample before bulk production. Contact LINHAO Toys with your artwork, target quantity and packaging brief for a quotation. This is a non-edible squeeze toy.",
  "seoTitle": "Custom Crunchy Butter Squishy | TPR OEM Manufacturer",
  "seoDescription": "Customize TPR crunchy butter squishy toys with moving block filling, squeeze-activated crackling sound, branded printing and packaging. Request an OEM quote.",
  "alt": "Pink and mint green TPR crunchy butter squishy bars with printed butter-stick artwork",
  "keywords": [
    "crunchy butter squishy",
    "custom crunchy butter squishy",
    "TPR butter squishy manufacturer",
    "block filled squishy",
    "wholesale butter squishy",
    "custom ASMR squishy"
  ],
  "images": {
    "hero": "/images/products/custom-crunchy-butter-squishy/hero.png"
  },
  "gallery": [
    {
      "id": "butter-bars",
      "src": "/images/products/custom-crunchy-butter-squishy/hero.png",
      "label": "Pink and mint butter-bar designs"
    }
  ],
  "video": "/videos/custom-crunchy-butter-squishy.mp4",
  "videoUploadDate": "2026-09-29T08:00:00+08:00",
  "lastModified": "2026-09-29",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-pu-toast-squishy-blind-box",
  "name": "Custom Toast Squishy Blind Box — PU Bread Series",
    customMaterial: "PU",
  "category": "Custom PU Food Squishy / OEM",
  "tag": "Three Toast Designs · Custom Blind Box",
  "note": "Develop a custom toast squishy blind box collection in PU from your artwork, with character faces, bread texture, topping shapes and detailed painted finishes. The supplied design references show Honey Butter, Strawberry Cream and Matcha directions. Work with LINHAO Toys to define colors, dimensions, squeeze feel, recovery speed and finish details through physical sampling. For retail programs, plan individual blind boxes, variant ratios, box artwork and display packing together. Agree on paint appearance and durability checks using an approved sample before bulk production. MOQ from 1,000 pieces; confirm quantities per design and packaging with the quotation. Images show design concepts, not finished production samples. These are non-edible toys.",
  "seoTitle": "Custom Toast Squishy Blind Box | PU Bread OEM",
  "seoDescription": "Develop a custom toast squishy blind box in PU with painted faces, topping designs and branded packaging. Honey, strawberry and matcha references. MOQ from 1,000.",
  "alt": "Custom PU toast squishy design reference showing honey butter topping, smiling face and detailed bread texture",
  "keywords": ["custom toast squishy blind box","custom toast squishy blind box manufacturer","custom toast squishy blind box OEM"],
  "images": {
    "hero": "/images/products/custom-pu-toast-squishy-blind-box/honey-butter.webp"
  },
  "gallery": [
    {
      "id": "honey-butter",
      "src": "/images/products/custom-pu-toast-squishy-blind-box/honey-butter.webp",
      "label": "Honey Butter toast design reference"
    },
    {
      "id": "strawberry-cream",
      "src": "/images/products/custom-pu-toast-squishy-blind-box/strawberry-cream.webp",
      "label": "Strawberry Cream toast design reference"
    },
    {
      "id": "matcha",
      "src": "/images/products/custom-pu-toast-squishy-blind-box/matcha.webp",
      "label": "Matcha toast design reference"
    }
  ],
  "lastModified": "2026-09-26",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-smiling-burger-squishy",
  "name": "Custom PU Burger Squishy — Smiling Hamburger Toy",
    customMaterial: "PU",
  "category": "Custom PU Food Squishy / OEM",
  "tag": "Custom Colors & Smiling Face",
  "note": "LINHAO Toys can make a custom PU foam burger squishy from your artwork. Choose the bun and filling colors, change the smiling face or specify where your logo should go. For a different bun shape, size or arrangement of sculpted layers, send front and side views so we can review the mold and quote the design. The image is an AI-prepared design reference for this non-edible toy. Approve the colors, hand feel and recovery on a physical sample before production.",
  "seoTitle": "Custom Burger Squishy Toys | PU Foam, Logos & Packaging",
  "seoDescription": "Customize a PU foam burger squishy with bun colors, face artwork, a logo and retail packaging. MOQ 1,000 per shape and color. Send your design for a factory quote.",
  "alt": "Design reference for an orange smiling hamburger squishy with green lettuce, yellow cheese and a brown patty",
  "keywords": ["custom PU burger squishy","custom PU burger squishy manufacturer","custom PU burger squishy OEM"],
  "images": {
    "hero": "/images/products/custom-smiling-burger-squishy/hero.webp"
  },
  "gallery": [
    {
      "id": "hero",
      "label": "Custom design reference",
      "src": "/images/products/custom-smiling-burger-squishy/hero.webp"
    }
  ],
  "lastModified": "2026-11-15",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-tpr-squishy-brand-inserts",
  "name": "Custom TPR Squishy with Logo Inserts & Branded Blocks",
    customMaterial: "TPR",
  "category": "Custom TPR Squishy / OEM",
  "tag": "Custom Blocks, Logo Pieces & Moving Inserts",
  "note": "Develop a custom TPR squishy with logo inserts to put your brand inside a translucent squeeze toy. Customize the internal pieces as branded building blocks, logo-shaped plastic pieces, flat plastic inserts or other plastic shapes to suit your project. When squeezed, the inserts move with the internal filling, creating a visible flowing effect. The reference design shows a translucent purple cube with contrasting inserts and a matching window box. Discuss your preferred insert shape, artwork, colors, cube dimensions and packaging with LINHAO Toys. Final insert design and movement are confirmed through sample approval.",
  "seoTitle": "Custom TPR Squishy with Logo Inserts | Branded Blocks OEM",
  "seoDescription": "Custom TPR squishy toys with logo inserts, branded blocks or plastic pieces that move when squeezed. Specify insert shapes, colors and retail packaging.",
  "alt": "Translucent purple TPR squishy cube with custom plastic inserts beside a pink and purple window box",
  "keywords": ["custom TPR squishy with logo inserts","custom TPR squishy with logo inserts manufacturer","custom TPR squishy with logo inserts OEM"],
  "images": {
    "hero": "/images/products/custom-tpr-squishy-brand-inserts/hero.webp"
  },
  "gallery": [
    {
      "id": "hero",
      "label": "Product and window-box reference",
      "src": "/images/products/custom-tpr-squishy-brand-inserts/hero.webp"
    },
    {
      "id": "detail",
      "label": "Custom internal insert detail",
      "src": "/images/products/custom-tpr-squishy-brand-inserts/detail.webp"
    }
  ],
  "lastModified": "2026-09-26",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
{
  "slug": "custom-pu-ice-skate-squishy",
  "name": "Custom PU Ice Skate Squishy Toy",
    customMaterial: "PU",
  "category": "Custom PU Squishy / OEM",
  "tag": "Ice Skate Design · Custom PU",
  "note": "A custom PU ice skate squishy with sculpted laces, stitched-look details, a rounded boot and a skate-shaped base for an original sports-themed collection. The design shown combines mint green, pale yellow, cream and light blue with a sun motif. Customize the appearance, colors, dimensions and recovery speed to suit your collection. Review the front-angle, side and squeeze-reference images, then send your artwork and requirements for a quotation. MOQ from 1,000 pieces. This is a decorative squeeze toy, not wearable skating equipment.",
  "seoTitle": "Custom PU Ice Skate Squishy | OEM from 1,000 Pieces",
  "seoDescription": "Custom PU ice skate squishy toys with sculpted laces and buyer-defined colors, dimensions and recovery speed. MOQ from 1,000 pieces. Request a design quote.",
  "alt": "Mint green PU ice skate squishy toy with pale yellow laces, cream panels, a sun motif and a light blue skate-shaped base",
  "keywords": ["custom PU ice skate squishy","custom PU ice skate squishy manufacturer","custom PU ice skate squishy OEM"],
  "images": {
    "hero": "/images/products/custom-pu-ice-skate-squishy/hero.webp"
  },
  "gallery": [
    {
      "id": "hero",
      "label": "Front-angle view",
      "src": "/images/products/custom-pu-ice-skate-squishy/hero.webp"
    },
    {
      "id": "side",
      "label": "Side view",
      "src": "/images/products/custom-pu-ice-skate-squishy/side.webp"
    },
    {
      "id": "squeeze",
      "label": "Squeeze reference",
      "src": "/images/products/custom-pu-ice-skate-squishy/squeeze.webp"
    }
  ],
  "lastModified": "2026-09-26",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
  {
    "slug": "ultra-slow-rising-realistic-pu-food-squishy",
    "name": "Custom PU Food Squishy Toys — Realistic & Ultra-Slow Rising",
    customMaterial: "PU",
    "category": "Realistic PU Food Squishy / Wholesale",
    "tag": "Ultra-Slow Recovery & Moist Feel",
    "note": "Custom PU food squishy toys combine lifelike food shapes, detailed surface textures and ultra-slow recovery for original retail collections. The soft, moist-feeling touch is designed to evoke the feel of real food. Explore five photographed styles, including textured bread, a golden round design, a brown square design, strawberry and butter stick, and watch the actual squeeze demonstration. Discuss custom shapes, colors, surface details and recovery preferences for your collection. MOQ from 1,000 pieces; confirm your selected styles and quantities when requesting a quotation. These are non-edible squishy toys.",
    "seoTitle": "Custom Food Squishy Manufacturer | Realistic PU OEM",
    "seoDescription": "Custom food squishy manufacturer for realistic PU shapes, ultra-slow recovery and moist-feeling textures. View samples and video. MOQ from 1,000 pieces.",
    "alt": "Highly realistic textured golden bread bun PU squishy from the ultra-slow-rising food series",
    "keywords": ["custom food squishy manufacturer","custom PU food squishy toys","realistic food squishy OEM","custom slow rising food squishy"],
    "images": {
      "hero": "/images/products/ultra-slow-rising-realistic-pu-food-squishy/textured-bun.jpg"
    },
    "gallery": [
      {
        "id": "textured-bun",
        "label": "Textured bread bun",
        "src": "/images/products/ultra-slow-rising-realistic-pu-food-squishy/textured-bun.jpg"
      },
      {
        "id": "golden-round",
        "label": "Golden round design",
        "src": "/images/products/ultra-slow-rising-realistic-pu-food-squishy/golden-round.jpg"
      },
      {
        "id": "brown-square",
        "label": "Brown square design",
        "src": "/images/products/ultra-slow-rising-realistic-pu-food-squishy/brown-square.jpg"
      },
      {
        "id": "strawberry",
        "label": "Strawberry",
        "src": "/images/products/ultra-slow-rising-realistic-pu-food-squishy/strawberry.jpg"
      },
      {
        "id": "butter-stick",
        "label": "Butter stick",
        "src": "/images/products/ultra-slow-rising-realistic-pu-food-squishy/butter-stick.jpg"
      }
    ],
    "video": "/videos/ultra-slow-rising-realistic-pu-food-squishy.mp4",
    "videoUploadDate": "2026-09-20",
    "lastModified": "2026-10-04",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "premium-custom-pu-character-figure",
    "name": "Custom PU Character Squishy Figures",
    customMaterial: "PU",
    "category": "Custom PU Character / OEM",
    "tag": "Fine Detail & Paint Finish",
    "note": "Custom PU character squishy figures combine sculpted facial features, crisp clothing lines and detailed painted finishes for buyer-defined character projects. The photographed design combines expressive eyes, cap artwork, a white top, black trousers and silver-tone decorative accents. Customize the character appearance, colors and recovery speed to match your project. View the actual product photo and demonstration video, then send your artwork and requirements for a quotation. MOQ from 1,000 pieces.",
    "seoTitle": "Custom Character Squishy Toys | PU Mascot Figures",
    "seoDescription": "Custom character squishy manufacturer for original PU figures, sculpted details and painted finishes. Customize recovery speed and packaging. MOQ from 1,000.",
    "alt": "Custom PU character figure with a gray printed cap, expressive eyes, white shirt, black trousers and silver-tone details",
    "keywords": ["custom character squishy manufacturer","custom PU character squishy","custom mascot squishy toys","PU character figure OEM"],
    "images": {
      "hero": "/images/products/premium-custom-pu-character-figure.jpg"
    },
    "video": "/videos/premium-custom-pu-character-figure.mp4",
    "videoUploadDate": "2026-09-19",
    "lastModified": "2026-12-25",
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    "slug": "custom-pu-high-rebound-ball",
    "name": "Custom PU High Rebound Ball",
    lastModified: "2026-09-26",
    customMaterial: "PU",
    "category": "PU Elastic Ball / Wholesale",
    "tag": "Custom Sizes & Colors",
    "note": "Develop a custom PU high rebound ball with your preferred diameter, colors and branding, using the colorful outer design and contrasting circular details as a reference. Customize the ball size and color to suit your retail range, promotional project or wholesale assortment. The image shows red, blue, green, yellow, orange and pink options. Contact us with your preferred diameter, colors and quantity to discuss samples, branding and packaging.",
    "seoTitle": "Custom PU High Rebound Ball | Size & Color OEM",
    "seoDescription": "Custom PU high rebound balls with buyer-defined diameters and colors for branded retail and promotional projects. Discuss samples, branding and packaging.",
    "alt": "Red PU high rebound ball held in a hand with blue green yellow orange and pink balls in the background",
    "keywords": ["custom PU high rebound ball","custom PU high rebound ball manufacturer","custom PU high rebound ball OEM"],
    "images": {
      "hero": "/images/products/custom-pu-high-rebound-ball.png"
    },
    "featured": true,
    "detailsOnRequest": true,
    "filterGroup": "squishy"
  },
  {
    slug: "pu-wrist-reflex-training-ball",
    name: "PU Wrist Reflex Training Ball with Wrist Strap",
    category: "PU Reaction Training Ball / Wholesale",
    tag: "Elastic Return-Cord Design",
    note: "PU wrist reflex training ball with a wrist strap and elastic return cord. The PU ball is stated by the owner to have good elasticity, supporting hand-eye coordination practice, reaction drills and light recreational training. The supplied image shows blue, yellow, red, pink and multicolor directions. Confirm the final ball diameter, cord length, wrist-strap construction, color mix, unit packing, order quantity and supply timing with the quotation.",
    seoTitle: "PU Wrist Reflex Training Ball Wholesale | Elastic Wrist Ball",
    seoDescription: "Source PU wrist reflex training balls with an elastic return cord and wrist strap for coordination drills, recreational training and wholesale programs.",
    alt: "PU wrist reflex training balls in blue yellow red pink and multicolor options with elastic return cords and black wrist straps",
    keywords: [
      "PU wrist reflex training ball wholesale",
      "elastic wrist ball supplier",
      "hand eye coordination training ball",
      "reaction training ball with wrist strap",
      "wrist rebound ball bulk",
      "PU reflex ball manufacturer",
    ],
    images: {
      hero: "/images/products/pu-wrist-reflex-training-ball.png",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "christmas-mystery-dumpling-squishy-advent-calendar",
    name: "Christmas Mystery Dumpling Squishy Advent Calendar",
    category: "Christmas Squishy Advent Calendar / Wholesale",
    tag: "24-Day Surprise Calendar",
    note: "Count down to Christmas with a mystery squishy advent calendar. The 24-gift calendar presentation pairs dumpling and bao-bun characters with a colorful mix of festive squeeze-toy shapes, including Santa hats, reindeer antlers and scarf details. A seasonal gift-box format for toy stores, gift shops and holiday retail assortments. Contact us to confirm the final 24-piece mix, material, dimensions, packaging language, order quantity and delivery schedule.",
    seoTitle: "Dumpling Squishy Advent Calendar Wholesale | 24-Day Christmas",
    seoDescription: "Explore a 24-day Christmas mystery dumpling squishy advent calendar for wholesale holiday gifts. Request assortment, packaging and quantity-based pricing.",
    alt: "Christmas mystery dumpling squishy advent calendar with colorful festive bun characters and mixed squeeze toys displayed on a 24-gift box",
    keywords: [
      "dumpling squishy advent calendar wholesale",
      "Christmas mystery dumpling blind box",
      "24 day squishy advent calendar",
      "Christmas squishy gift set bulk",
      "bao bun squishy calendar",
      "holiday sensory toy calendar supplier",
    ],
    images: {
      hero: "/images/products/dumpling-advent-calendar-assortment.png",
      detail: "/images/products/dumpling-advent-calendar-opening.png",
      packaging: "/images/products/dumpling-advent-calendar-packaging.png",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "christmas-pu-squishy-toy-assortment",
    name: "Christmas PU Squishy Toy Assortment",
    category: "Christmas Squishy / Wholesale",
    tag: "Seasonal Christmas Series",
    note: "Christmas-themed PU squishy assortment for seasonal gift, novelty and holiday retail programs. The supplied image shows snowman, Christmas tree cake, wreath, bow cake, house and paw-style directions in red, green and white colorways. PU material is stated by the owner; confirm the final design mix, size, softness or rebound, unit packing, quantity and supply timing with the quotation.",
    seoTitle: "Christmas PU Squishy Toys Wholesale | Holiday Assortment",
    seoDescription: "Source Christmas PU squishy toy assortments with snowman, tree, wreath, bow, house and dessert designs for seasonal wholesale and gift programs.",
    alt: "Christmas PU squishy toy assortment with snowman tree wreath bow cake house and paw designs",
    keywords: [
      "Christmas squishy toys wholesale",
      "PU Christmas squishy toys",
      "holiday squishy assortment",
      "snowman squishy wholesale",
      "Christmas gift squishy toys",
      "seasonal novelty toys supplier",
    ],
    images: {
      hero: "/images/products/christmas-pu-squishy-toy-assortment/hero.png",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "sesame-braided-bread-pu-squishy",
    name: "Sesame Braided Bread PU Squishy Toy",
    category: "Food PU Squishy / Wholesale",
    tag: "Bakery Food Series",
    note: "Braided baked-bread PU squishy with toasted color shading, black and white sesame-style surface decoration and a paper baking-tray presentation. The supplied image marks a 10 × 5.5 × 5.5 cm reference. Confirm the final size tolerance, softness or rebound, decoration, unit packing, quantity and supply timing with the quotation.",
    seoTitle: "Sesame Bread PU Squishy Toy Wholesale",
    seoDescription: "Source braided sesame bread PU squishy toys for bakery-themed novelty, sensory and gift assortments. Request size, rebound and packing details.",
    alt: "braided sesame bread PU squishy toy shown in paper baking tray with 10 by 5.5 by 5.5 cm reference",
    keywords: [
      "bread squishy toy wholesale",
      "PU food squishy supplier",
      "sesame bread squishy",
      "bakery squishy toy bulk",
      "realistic bread stress toy",
      "food squishy assortment",
    ],
    images: {
      hero: "/images/products/sesame-braided-bread-pu-squishy/hero.png",
    },
    featured: true,
    detailsOnRequest: true,
    referenceSize: "10 × 5.5 × 5.5 cm shown in the supplied image",
    filterGroup: "squishy",
  },
  {
    slug: "dessert-cake-pu-squishy-keychain-assortment",
    name: "Dessert Cake PU Squishy Keychain Assortment",
    category: "PU Dessert Squishy Keychain / Wholesale",
    tag: "Four Dessert Directions",
    note: "PU dessert squishy keychain assortment shown in chocolate pudding, pink strawberry cake, brown sweet biscuit and blue strawberry roll-cake directions. The supplied photos show clear zip-style protective covers with keyring, bell or flower-shaped charm details. Confirm the final design mix, hardware, size, softness or rebound, packing, quantity and supply timing with the quotation.",
    seoTitle: "Dessert Cake PU Squishy Keychains Wholesale",
    seoDescription: "Source PU dessert cake squishy keychains in chocolate, strawberry, biscuit and roll-cake designs with custom accessories and retail packing.",
    alt: "PU dessert cake squishy keychain assortment with chocolate strawberry biscuit and blue roll cake designs",
    keywords: [
      "cake squishy keychain wholesale",
      "PU dessert squishy supplier",
      "strawberry cake squishy keychain",
      "food squishy bag charm",
      "dessert stress toy bulk",
      "custom squishy keychain",
    ],
    images: {
      hero: "/images/products/dessert-cake-pu-squishy-keychain-assortment/hero.png",
      detail: "/images/products/dessert-cake-pu-squishy-keychain-assortment/detail.png",
      packaging: "/images/products/dessert-cake-pu-squishy-keychain-assortment/packaging.png",
      oemCase: "/images/products/dessert-cake-pu-squishy-keychain-assortment/oem-case.png",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "chocolate-drizzle-cream-cake-pu-squishy",
    name: "Chocolate Drizzle Cream Cake PU Squishy",
    category: "Food PU Squishy / Wholesale",
    tag: "Cream Cake Direction",
    note: "Square cream-cake PU squishy direction with pink textured cream, chocolate-colored drizzle and colorful decorative pieces. Suitable for bakery-themed novelty, sensory and gift assortments. Confirm the final decoration, size, softness or rebound, unit packing, quantity and supply timing with the quotation.",
    seoTitle: "Chocolate Drizzle Cream Cake PU Squishy Wholesale",
    seoDescription: "Source chocolate-drizzle cream cake PU squishy toys for bakery-themed novelty and gift assortments. Request decoration, size and packing details.",
    alt: "chocolate drizzle cream cake PU squishy with pink textured cream and colorful decorations",
    keywords: [
      "cream cake squishy wholesale",
      "chocolate drizzle squishy toy",
      "PU dessert squishy supplier",
      "bakery squishy toy bulk",
      "cake stress toy wholesale",
      "food themed squishy assortment",
    ],
    images: {
      hero: "/images/products/chocolate-drizzle-cream-cake-pu-squishy/hero.png",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },


  {
    slug: "aurora-glitter-strawberry-slow-rise-squishy",
    name: "Aurora Glitter Strawberry Slow-Rise Squishy Assortment",
    category: "Glitter Strawberry Squishy / Wholesale",
    tag: "Four-Color Aurora Glitter",
    note: "Translucent strawberry-shaped slow-rise squishy assortment stated as a four-color maltose-fill direction, with aurora glitter flakes and bright fruit colorways for sensory, novelty and gift retail. The supplied image shows pink, yellow-green and orange examples; confirm the fourth color, exact outer material, internal fill, rebound target, size, packing, quantity and supply timing with the quotation.",
    seoTitle: "Aurora Glitter Strawberry Slow-Rise Squishy Wholesale",
    seoDescription: "Source four-color aurora glitter strawberry slow-rise squishy toys for sensory, novelty and gift assortments. Request color, fill, rebound and packing details.",
    alt: "aurora glitter strawberry slow-rise squishy assortment in translucent pink yellow-green and orange colorways",
    keywords: [
      "glitter strawberry squishy wholesale",
      "aurora glitter squishy toy",
      "slow rise strawberry squishy",
      "maltose filled squishy toy",
      "transparent fruit squishy bulk",
      "four color squishy assortment",
    ],
    images: images("aurora-glitter-strawberry-slow-rise-squishy", "/images/products/aurora-glitter-strawberry-slow-rise-squishy/hero.webp"),
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },

  {
    slug: "fruit-building-block-squishy-assortment",
    name: "Food-Themed Crunchy Building Block Squishy Assortment",
    category: "Food Sensory Squishy / Wholesale",
    tag: "Crunchy Sound & Mixed Styles",
    note: "Food-themed sensory squeeze assortment shown with potato, strawberry, cheese cube and wedge, plus a colored building-block mix ball. The supplied visuals show a crunchy sound direction, soft squeeze feel and potato retail-box and display options. Confirm the exact outer material, internal fill or insert, sound mechanism, design mix, size, packing, quantity and supply timing with the quotation.",
    seoTitle: "Food-Themed Crunchy Building Block Squishy Wholesale",
    seoDescription: "Source potato, strawberry, cheese and block-mix crunchy squishy toys for sensory and novelty retail. Request sound, design and display-box specifications.",
    alt: "food themed crunchy building block squishy assortment with potato strawberry cheese and block mix designs",
    keywords: [
      "food themed sensory squeeze toys",
      "crunchy squishy toy wholesale",
      "potato squishy toy",
      "cheese squishy toy",
      "strawberry squishy toy bulk",
      "building block squishy assortment",
    ],
    images: {
      hero: "/images/products/fruit-building-block-squishy-assortment/hero-20260825.webp",
      detail: "/images/products/fruit-building-block-squishy-assortment/detail-20260825.webp",
      oemCase: "/images/products/fruit-building-block-squishy-assortment/oem-case-20260825.webp",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "custom-bunny-plush-keychain",
    name: "Custom Bunny Plush Keychain & Bag Charm",
    category: "Plush Keychain · OEM/ODM",
    tag: "Custom Character & Outfit",
    note: "Soft bunny plush keychain and bag charm shown in two cute character directions for accessory, gift and collectible programs. Develop a custom plush keychain with buyer-specified rabbit proportions, fabric colors, facial embroidery, clothing, attachment hardware, label and retail packaging. Confirm the final material, filling, size, sample, quantity and supply timing with the quotation.",
    seoTitle: "Custom Bunny Plush Keychain Manufacturer",
    seoDescription: "Source custom bunny plush keychains and bag charms with custom colors, embroidery, outfits, hardware, labels and retail packaging for wholesale programs.",
    alt: "custom bunny plush keychain and rabbit bag charm manufacturer with outfit and hardware options",
    keywords: [
      "custom plush keychain",
      "custom plush keychain manufacturer",
      "custom bunny plush keychain",
      "rabbit bag charm wholesale",
      "OEM plush keychain supplier",
      "custom stuffed animal keychain",
    ],
    images: {
      hero: "/images/products/custom-bunny-plush-keychain/hero.webp",
      detail: "/images/products/custom-bunny-plush-keychain/detail.webp",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "custom-teddy-bear-plush-keychain",
    name: "Custom Teddy Bear Plush Keychain & Bag Charm",
    category: "Plush Keychain · OEM/ODM",
    tag: "Custom Outfit & Hardware",
    note: "Cute teddy bear plush keychain and bag charm shown in seasonal and everyday outfit directions for gift, fashion-accessory and collectible programs. Customize the bear color, clothing, embroidery, hook or strap, logo tag and retail packaging. Confirm the final material, filling, size, sample, packing, order quantity and supply timing with the quotation.",
    seoTitle: "Custom Teddy Bear Plush Keychain Manufacturer",
    seoDescription: "Develop custom teddy bear plush keychains and bag charms with buyer-specified outfits, embroidery, hardware, logo tags and retail packaging for wholesale programs.",
    alt: "custom teddy bear plush keychain and cute bag charm with outfit and clip options wholesale",
    keywords: [
      "custom teddy bear keychain",
      "plush bear bag charm wholesale",
      "cute plush keychain manufacturer",
      "OEM teddy bear keychain",
      "custom stuffed animal bag charm",
      "plush keychain with custom outfit",
    ],
    images: {
      hero: "/images/products/custom-teddy-bear-plush-keychain/hero.webp",
      oemCase: "/images/products/custom-teddy-bear-plush-keychain/oem-case.webp",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "sea-salt-blue-coconut-oil-squishy-ball",
    name: "Sea Salt Blue Moldable Coconut Oil Squishy Ball",
    category: "Handmade Squishy Ball / Wholesale",
    tag: "Moldable Coconut Oil",
    note: "Sea-salt-blue handmade squeeze ball shown with pastel color options for sensory assortments, desk stress relief and novelty gifting. The product is stated as a moldable coconut-oil squishy; confirm the exact composition, size, firmness, color assortment, packing, order quantity and supply timing with the quotation.",
    seoTitle: "Moldable Coconut Oil Squishy Ball Wholesale",
    seoDescription: "Source sea-salt-blue moldable coconut oil squishy balls with pastel color options for sensory, gift and wholesale novelty assortments. Request product and packing details.",
    alt: "sea salt blue handmade moldable coconut oil squishy ball with pastel color options wholesale",
    keywords: [
      "coconut oil squishy ball",
      "moldable squishy ball wholesale",
      "handmade stress ball supplier",
      "pastel sensory ball bulk",
      "sea salt blue squeeze ball",
      "custom squishy ball",
    ],
    images: {
      hero: "/images/products/sea-salt-blue-coconut-oil-squishy-ball/hero.webp",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "halloween-pumpkin-candy-corn-squishy",
    name: "Halloween Pumpkin & Candy Corn Squishy Assortment",
    category: "Halloween Squishy / Wholesale",
    tag: "Two Seasonal Designs",
    note: "Pumpkin and candy-corn squeeze-toy designs shown as a coordinated seasonal assortment for Halloween displays, holiday gifts and novelty retail. Contact us to confirm the material, size, available design mix, packing, order quantity and supply timing.",
    seoTitle: "Halloween Pumpkin & Candy Corn Squishy Wholesale",
    seoDescription: "Source pumpkin and candy corn squishy toys for Halloween displays, seasonal gifts and wholesale novelty assortments. Request design, packing and quotation details.",
    alt: "Halloween pumpkin and candy corn squishy squeeze toy assortment wholesale",
    keywords: [
      "Halloween squishy toys wholesale",
      "pumpkin squishy toy bulk",
      "candy corn squishy wholesale",
      "Halloween squeeze toy supplier",
      "seasonal stress relief toy",
      "holiday squishy assortment",
    ],
    images: {
      hero: "/images/products/halloween-pumpkin-candy-corn-squishy/hero.png",
      detail: "/images/products/halloween-pumpkin-candy-corn-squishy/detail.png",
    },
    featured: true,
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "monster-munch-squishy-display-box",
    name: "Monster Munch Squishy Toy in Display Box",
    category: "Monster Squishy / Wholesale",
    tag: "12 cm Display Box",
    note: "Green one-eyed monster squeeze toy shown in a clear 12 × 12 × 12 cm retail display box for Halloween, Christmas gifting, novelty stores and stress-relief toy assortments. Confirm the product material, exact item size, packing configuration, quantity and supply timing with the quotation.",
    seoTitle: "Monster Squishy Toy Wholesale | 12 cm Display Box",
    seoDescription: "Wholesale Monster Munch squishy toys in a 12 cm retail display box for Halloween, Christmas gifts and novelty ranges. Request packing and quotation details.",
    alt: "green one eyed Monster Munch squishy toy in 12 cm clear display box wholesale",
    keywords: [
      "monster squishy toy wholesale",
      "Halloween monster squeeze toy",
      "boxed stress relief toy bulk",
      "monster squeeze Christmas gift",
      "kids novelty squishy wholesale",
      "squishy toy with display box",
    ],
    images: {
      hero: "/images/products/monster-munch-squishy-display-box/hero.png",
    },
    featured: true,
    detailsOnRequest: true,
    referenceSize: "12 × 12 × 12 cm display box shown",
    filterGroup: "squishy",
  },
  {
    slug: "tpr-slow-rising-dice-squishy-color-box",
    name: "TPR Slow-Rising Dice Squishy in Color Box",
    category: "TPR Dice Squishy / Wholesale",
    tag: "Color Box Packaging",
    note: "Dice-shaped TPR squishy supplied in a printed color box for novelty retail, gift shops and wholesale toy assortments. Contact us to confirm available colors, packing configuration, order quantity and current lead time before ordering.",
    seoTitle: "TPR Slow-Rising Dice Squishy Wholesale | Color Box",
    seoDescription: "Source TPR slow-rising dice squishy toys in color-box packaging for wholesale novelty and gift assortments. Request colors, packing and quotation details.",
    alt: "TPR slow-rising dice squishy toy in blue color box packaging wholesale",
    keywords: [
      "TPR dice squishy wholesale",
      "slow rising dice squishy",
      "dice squeeze toy bulk",
      "TPR stress toy supplier",
      "color box squishy toy",
      "novelty dice fidget toy",
    ],
    images: {
      hero: "/images/products/tpr-slow-rising-dice-squishy-color-box/hero.png",
    },
    detailsOnRequest: true,
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-highland-cow-tpr-squishy",
    name: "Ready Stock Highland Cow TPR Squishy Toy",
    category: "TPR Animal Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Highland cow TPR squeeze toy available in brown and orange colorways with a retail presentation box. Suitable for novelty stores, gift shops, impulse displays and bulk toy assortments. Request a live stock, unit-packing and carton check before ordering.",
    seoTitle: "Highland Cow TPR Squishy Toy Wholesale | Ready Stock",
    seoDescription: "Source ready-stock Highland cow TPR squishy toys in brown and orange colorways with retail-box presentation. Request live stock, carton packing and dispatch details.",
    alt: "ready stock brown and orange Highland cow TPR squishy toys wholesale",
    keywords: [
      "Highland cow squishy wholesale",
      "TPR cow squeeze toy",
      "cow stress toy bulk",
      "ready stock TPR squishy",
      "animal squishy toy supplier",
      "Highland cattle fidget toy",
    ],
    images: {
      hero: "/images/products/ready-stock-highland-cow-tpr-squishy/hero.png",
      packaging: "/images/products/ready-stock-highland-cow-tpr-squishy/packaging.png",
    },
    featured: true,
    bestseller: true,
    availability: "ready-stock",
    filterGroup: "squishy",
  },
  {
    slug: "squeaky-tongue-popping-animal-squishy",
    name: "Squeaky Tongue-Popping Animal Squishy Toy",
    category: "Squeaky Animal Squishy / Wholesale",
    tag: "Funny Squeeze Toy",
    note: "Funny animal squeeze toy with a tongue-popping action and built-in squeaker sound. Supplied in a colorful countertop display box with assorted animal designs for novelty stores, gift shops, party favors and bulk toy assortments.",
    seoTitle: "Squeaky Tongue-Popping Animal Squishy Toy Wholesale",
    seoDescription: "Wholesale squeaky tongue-popping animal squishy toys with funny squeeze action, BB squeaker sound, assorted animal designs and retail display-box packing.",
    alt: "squeaky tongue popping animal squishy toy wholesale display box",
    keywords: ["squeaky animal squishy toy", "tongue popping squeeze toy", "funny stress toy wholesale", "animal squeaker toy bulk"],
    images: {
      hero: "/images/products/squeaky-tongue-popping-animal-squishy/hero.png",
      packaging: "/images/products/squeaky-tongue-popping-animal-squishy/display-box.png",
    },
    featured: true,
    filterGroup: "squishy",
  },

  {
    slug: "ready-stock-chocolate-bar-squishy",
    lastModified: "2026-10-31",
    name: "Ready Stock Chocolate Bar Squishy",
    category: "Food Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Chocolate-bar squeeze toy in retail-ready packaging for novelty shops, gift stores, seasonal displays and bulk buyers. Ask us to confirm live quantity, unit packing, carton details and dispatch timing before ordering.",
    seoTitle: "Ready Stock Chocolate Bar Squishy Wholesale",
    seoDescription: "Source ready-stock chocolate bar squishy toys for wholesale novelty retail, gift stores and seasonal displays. Request a live stock, packing and dispatch check.",
    alt: "ready stock chocolate bar squishy squeeze toy wholesale retail packaging",
    keywords: ["chocolate bar squishy wholesale", "food squishy toy bulk", "ready stock squeeze toy", "chocolate stress toy supplier"],
    images: images("ready-stock-chocolate-bar-squishy", "/images/products/ready-stock-chocolate-bar-squishy/hero-20260815.png"),
    featured: true,
    availability: "ready-stock",
    filterGroup: "squishy",
  },

  {
    slug: "ready-stock-halloween-butter-bar-squishy",
    name: "Ready Stock Halloween Butter Bar Squishy",
    category: "Halloween Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Halloween butter-bar squeeze toy in seasonal retail presentation for gift shops, party suppliers and bulk novelty assortments. Ask us to confirm current available quantity, unit packing, carton details and dispatch timing before ordering.",
    seoTitle: "Halloween Butter Bar Squishy Wholesale | Ready Stock",
    seoDescription: "Source Halloween butter bar squishy toys for wholesale seasonal retail, party favors and novelty assortments. Request a live stock, packing and dispatch check.",
    alt: "ready stock Halloween butter bar squishy squeeze toy wholesale retail display",
    keywords: ["Halloween butter squishy wholesale", "Halloween squeeze toy bulk", "seasonal squishy toys in stock", "Halloween party favor supplier"],
    images: images("ready-stock-halloween-butter-bar-squishy", "/images/products/ready-stock-halloween-butter-bar-squishy/hero.png"),
    featured: true,
    availability: "ready-stock",
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-mango-squishy",
    name: "Ready Stock Mango Squishy",
    category: "Fruit Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Mango-shaped squeeze toy available for bulk wholesale orders. Reference size: 11.5 × 6 cm. Ask for current color availability, carton quantity and dispatch schedule.",
    seoTitle: "Ready Stock Mango Squishy Wholesale",
    seoDescription: "Wholesale ready-stock mango squishy toys for gift shops, novelty retail, party packs and bulk buyers. Ask for current stock and carton quantities.",
    alt: "ready stock mango squishy fruit squeeze toy wholesale 11.5 cm",
    keywords: ["mango squishy wholesale", "fruit squeeze toy bulk", "ready stock squishy toys", "mango stress toy supplier"],
    images: images("ready-stock-mango-squishy", "/images/products/ready-stock-mango-squishy/hero.png"),
    featured: true,
    bestseller: true,
    availability: "ready-stock",
    referenceSize: "11.5 × 6 cm",
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-giant-peach-squishy",
    name: "Ready Stock Giant Peach Squishy",
    category: "Jumbo Fruit Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Jumbo peach-shaped squishy for eye-catching novelty retail, seasonal gift displays and bulk purchase programs. Reference size: 17 × 15 cm. Contact us for live stock and packing details.",
    seoTitle: "Ready Stock Giant Peach Squishy Wholesale",
    seoDescription: "Buy jumbo peach squishy toys from ready stock for novelty retail, gift displays and bulk wholesale programs. Reference size 17 × 15 cm.",
    alt: "ready stock giant peach squishy wholesale jumbo fruit squeeze toy",
    keywords: ["giant peach squishy wholesale", "jumbo fruit squishy", "ready stock squeeze toy", "peach stress toy bulk"],
    images: images("ready-stock-giant-peach-squishy", "/images/products/ready-stock-giant-peach-squishy/hero.png"),
    featured: true,
    availability: "ready-stock",
    referenceSize: "17 × 15 cm",
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-cheese-cube-squishy",
    name: "Ready Stock Cheese Cube Squishy",
    category: "Novelty Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Boxed cheese-cube squeeze toy for countertop retail, gift packs and novelty-toy assortments. Reference product size: 12 × 12 × 12 cm. Ask for current stock quantity and outer-carton packing.",
    seoTitle: "Ready Stock Cheese Cube Squishy Wholesale",
    seoDescription: "Wholesale boxed cheese cube squishy toys from ready stock for novelty retail, gift packs and impulse displays. Reference size 12 cm.",
    alt: "ready stock cheese cube squishy boxed novelty squeeze toy wholesale",
    keywords: ["cheese cube squishy wholesale", "boxed novelty squeeze toy", "ready stock squishy toy", "cheese stress toy bulk"],
    images: images("ready-stock-cheese-cube-squishy", "/images/products/ready-stock-cheese-cube-squishy/hero.png"),
    featured: true,
    availability: "ready-stock",
    referenceSize: "12 × 12 × 12 cm",
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-giant-strawberry-squishy",
    name: "Ready Stock Giant Strawberry Squishy",
    category: "Jumbo Fruit Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Large strawberry squeeze toy available for wholesale novelty ranges, party gifts and retail displays. Reference size: 16 × 13 cm. Check current stock before placing a bulk order.",
    seoTitle: "Ready Stock Giant Strawberry Squishy Wholesale",
    seoDescription: "Wholesale ready-stock giant strawberry squishy toys for retail displays, party gifts and novelty assortments. Reference size 16 × 13 cm.",
    alt: "ready stock giant strawberry squishy wholesale fruit squeeze toy",
    keywords: ["giant strawberry squishy wholesale", "strawberry squeeze toy bulk", "ready stock fruit squishy", "jumbo stress toy supplier"],
    images: images("ready-stock-giant-strawberry-squishy", "/images/products/ready-stock-giant-strawberry-squishy/hero.png"),
    featured: true,
    availability: "ready-stock",
    referenceSize: "16 × 13 cm",
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-giant-banana-squishy",
    name: "Ready Stock Giant Banana Squishy",
    category: "Jumbo Fruit Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Oversized banana squeeze toy for novelty retail, party prizes and display-focused wholesale orders. Reference size: 35 × 7.5 cm. Ask for available stock, carton packing and dispatch timing.",
    seoTitle: "Ready Stock Giant Banana Squishy Wholesale",
    seoDescription: "Wholesale giant banana squishy toys from ready stock for novelty retail, party prizes and bulk gift programs. Reference size 35 cm.",
    alt: "ready stock giant banana squishy wholesale oversized fruit squeeze toy",
    keywords: ["giant banana squishy wholesale", "oversized banana squeeze toy", "ready stock novelty toys", "fruit stress toy bulk"],
    images: images("ready-stock-giant-banana-squishy", "/images/products/ready-stock-giant-banana-squishy/hero.png"),
    featured: true,
    availability: "ready-stock",
    referenceSize: "35 × 7.5 cm",
    filterGroup: "squishy",
  },
  {
    slug: "ready-stock-dragon-fruit-squishy",
    name: "Ready Stock Dragon Fruit Squishy",
    category: "Fruit Squishy / Wholesale",
    tag: "Ready Stock",
    note: "Dragon-fruit-shaped squeeze toy for colorful novelty retail, gift assortments and wholesale purchase. Reference size: 18.2 × 12 cm. Request a live stock check before ordering.",
    seoTitle: "Ready Stock Dragon Fruit Squishy Wholesale",
    seoDescription: "Wholesale ready-stock dragon fruit squishy toys for colorful novelty ranges, gift assortments and retail buyers. Reference size 18.2 × 12 cm.",
    alt: "ready stock dragon fruit squishy wholesale colorful fruit squeeze toy",
    keywords: ["dragon fruit squishy wholesale", "fruit squeeze toy ready stock", "novelty squishy bulk", "dragon fruit stress toy supplier"],
    images: images("ready-stock-dragon-fruit-squishy", "/images/products/ready-stock-dragon-fruit-squishy/hero.png"),
    featured: true,
    availability: "ready-stock",
    referenceSize: "18.2 × 12 cm",
    filterGroup: "squishy",
  },
  {
  "slug": "dumpling-squishy-blind-box",
  "name": "Wholesale Dumpling Squishy Toys — Custom PU Blind Boxes",
  "customMaterial": "PU",
  "category": "Custom PU Food Squishy / OEM",
  "tag": "Custom Pleats · Expressions · Packaging",
  "note": "Source crescent-shaped PU dumpling squishies for your retail line. Choose the pleat pattern, face artwork and body color. The minimum is 1,000 toys per shape and per color. For a wholesale quote, send your reference drawing, target dimensions, quantity in each color and the number of toys you want in each retail pack. We can review an individual blind box or a steamer-style presentation pack with your artwork. You can also specify the softness, recovery feel and optional scent for sampling. The golden studio image is an AI-edited photo reference with revised faces and background. The cream-and-sage artwork is a design concept. The squeeze video shows a reference sample with a different face. We review your drawing in 3D and send a physical sample for approval. Allow 12–15 days for sampling and 25–30 days for bulk production after sample approval. Allow additional time for sample delivery, revisions and freight. These are non-edible toys.",
  "seoTitle": "Wholesale Dumpling Squishy Toys | Custom PU Dumplings",
  "seoDescription": "Order custom PU dumpling squishies for resale from 1,000 pieces per shape and color. Choose the faces and pack format, then request a quote for your first run.",
  "alt": "Golden PU dumpling squishy design visualization with three revised smiling expressions on a cream studio background",
  "keywords": [
    "wholesale dumpling squishy",
    "wholesale squishy dumplings",
    "dumpling squishy wholesale",
    "custom PU dumpling squishy",
    "dumpling squishy blind box",
    "custom dumpling stress toy"
  ],
  "images": {
    "hero": "/images/products/dumpling-squishy-blind-box/custom-pu-hero.jpg"
  },
  "gallery": [
    {
      "id": "hero",
      "src": "/images/products/dumpling-squishy-blind-box/custom-pu-hero.jpg",
      "label": "Revised faces · AI-edited photo reference"
    },
    {
      "id": "concept",
      "src": "/images/products/dumpling-squishy-blind-box/custom-pu-concept.jpg",
      "label": "Original PU dumpling concept design"
    }
  ],
  "video": "/videos/custom-pu-dumpling-squishy.mp4",
  "videoUploadDate": "2026-10-09T12:00:00+08:00",
  "lastModified": "2026-12-02",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
  {
  "slug": "transparent-gel-cube-squishy",
  "name": "Sugar Squishy Ice Cubes — Glitter, Marble & Ocean Styles",
  "category": "TPR Ice Cube Squishy / Wholesale",
  "tag": "1,000 per style · Mix colors",
  "note": "Choose glitter, marble-pattern or ocean-animal ice cube squishies for your sensory toy range. Each cube has a TPR outer shell and petroleum jelly filling with a dense, maltose-like squeeze feel. The minimum order is 1,000 pieces per style, with mixed colors allowed within that style. Send your style selection, color quantities and packing requirements for a wholesale quote.",
  "seoTitle": "Sugar Squishy Ice Cubes Wholesale | TPR, MOQ 1,000",
  "seoDescription": "TPR sugar squishy ice cubes with petroleum jelly filling and maltose-like feel. Choose glitter, marble or ocean styles. MOQ 1,000 per style; mixed colors allowed.",
  "alt": "Pink, blue, purple and yellow glitter sugar squishy ice cubes with rounded corners",
  "keywords": [
    "sugar squishy",
    "ice cube squishy",
    "sugar squishy cube",
    "glitter squishy cube",
    "marble squishy cube",
    "ocean animal squishy cube",
    "transparent squishy cube",
    "TPR stress cube",
    "petroleum jelly filled squishy",
    "wholesale squishy cubes",
    "bulk ice cube squeeze toys"
  ],
  "images": {
    "hero": "/images/products/transparent-gel-cube-squishy/glitter-sugar-squishy-cubes.png",
    "detail": "/images/products/transparent-gel-cube-squishy/marble-ice-cube-squishies.png"
  },
  "gallery": [
    {
      "id": "glitter",
      "src": "/images/products/transparent-gel-cube-squishy/glitter-sugar-squishy-cubes.png",
      "label": "Glitter cubes — pink, blue, purple and yellow"
    },
    {
      "id": "marble",
      "src": "/images/products/transparent-gel-cube-squishy/marble-ice-cube-squishies.png",
      "label": "Marble-pattern cubes — colored swirl designs"
    },
    {
      "id": "ocean",
      "src": "/images/products/transparent-gel-cube-squishy/ocean-animal-squishy-cubes.png",
      "label": "Clear ocean cubes with fish, whale and octopus figures"
    }
  ],
  "lastModified": "2026-12-12",
  "featured": true,
  "detailsOnRequest": true,
  "filterGroup": "squishy"
},
  {
  "slug": "capybara-squishy-assortment",
  "name": "Custom Capybara PU Squishy Toys",
  "customMaterial": "PU",
  "category": "Custom PU Animal Squishy / OEM",
  "tag": "Costumes · Expressions · Backpacks",
  "note": "Develop custom capybara squishy toys in PU foam with original body shapes, costumes, facial expressions and sculpted accessories. The supplied product photos show swimming and fruit-themed outfits, headphones, a popcorn-style costume, animal-shaped backpacks and different expressions. Customize dimensions, colors, softness or hardness, scent, printed details and branded packaging, including blind boxes or retail display sets. Confirm the final design, decoration, squeeze feel and recovery against your physical sample. MOQ is 1,000 pieces per shape and per color; one shape in two colors starts at 2,000 pieces. Send artwork for 3D rendering, sampling and sample shipment for approval. Sampling takes 12–15 days and bulk production takes 25–30 days, with sample delivery, approval and freight transit separate. These are non-edible toys for animal-character, collectible and promotional gift collections.",
  "seoTitle": "Custom Capybara PU Squishy | OEM Manufacturer",
  "seoDescription": "Custom PU capybara squishy toys with costumes, expressions, backpacks, colors, softness, scent and branded packaging. MOQ 1,000 per shape and color. Request a quote.",
  "alt": "Six custom PU capybara squishy characters with colorful costumes, headphones and sculpted accessories",
  "keywords": [
    "custom capybara squishy",
    "capybara squishy manufacturer",
    "PU capybara squishy wholesale",
    "custom animal squishy toys",
    "private label capybara toys",
    "capybara blind box squishy"
  ],
  "images": {
    "hero": "/images/products/custom-pu-capybara-costume-assortment.png",
    "detail": "/images/products/custom-pu-capybara-backpack-expressions.png"
  },
  "gallery": [
    {
      "id": "hero",
      "src": "/images/products/custom-pu-capybara-costume-assortment.png",
      "label": "Custom PU capybara costume assortment"
    },
    {
      "id": "backpacks",
      "src": "/images/products/custom-pu-capybara-backpack-expressions.png",
      "label": "Animal backpacks and different facial expressions"
    }
  ],
  "lastModified": "2026-10-11",
  "featured": true,
  "filterGroup": "squishy"
},
  {
    slug: "soft-sticky-squishy-assortment",
    name: "Custom Soft Sticky Squishy Assortment",
    category: "Taba-Style Squishy · OEM/ODM",
    tag: "Social Trend",
    note: "Ultra-soft fruit and animal squeeze shapes created for trend-led sensory collections. Develop original shapes with custom surface feel, color, print, firmness, dust-control packaging and private-label presentation.",
    seoTitle: "Soft Sticky Squishy OEM Manufacturer",
    seoDescription: "Develop original soft sticky squishy shapes with custom firmness, surface feel, printing, protective packaging and private-label presentation.",
    alt: "custom soft sticky taba style squishy assortment wholesale manufacturer",
    keywords: [
      "taba squishy manufacturer",
      "soft sticky squishy wholesale",
      "custom TPR squishy toy",
      "fruit squishy assortment",
      "private label sensory toys",
      "OEM soft squishy supplier",
    ],
    images: images("soft-sticky-squishy-assortment", "/images/products/soft-sticky-squishy-assortment/hero.png"),
    featured: true,
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "custom-tpr-popsicle-butter-cube-squishy",
    name: "Custom TPR Cube Squishy & Food-Shape Assortment",
    lastModified: "2026-10-08",
    customMaterial: "TPR",
    category: "TPR Fidget Toy / OEM-ODM",
    tag: "Colorful Sensory Assortment",
    note: "Choose from existing TPR cube and other available food-inspired molds for gift and retail programs. Customize colors, transparent or marbled effects, hand feel, logo printing, protective packaging and mixed-SKU display packs. Confirm available molds and final specifications through sampling; new custom TPR shapes are not offered.",
    seoTitle: "Custom TPR Cube Squishy | Food-Shape Assortment OEM",
    seoDescription: "TPR cube squishies using existing molds. Customize colors, hand feel, logo printing and retail packaging. Confirm available food-shape options with a sample.",
    alt: "custom colorful TPR popsicle butter cube squishy fidget toy assortment manufacturer",
    keywords: ["custom TPR cube squishy","custom TPR cube squishy manufacturer","custom TPR cube squishy OEM"],
    images: images(
      "custom-tpr-popsicle-butter-cube-squishy",
      "/images/products/custom-tpr-popsicle-butter-cube-squishy/hero.png",
    ),
    featured: true,
    filterGroup: "squishy",
  },
  {
    slug: "bakery-slow-rise-squishy-assortment",
    name: "Custom Bakery Slow-Rise Squishy Assortment",
    category: "Food Squishy · Wholesale",
    tag: "Evergreen Seller",
    note: "Croissant, toast, roll, waffle, cake and cream-bun slow-rise toys for food-themed retail and gift programs. Customize bakery shapes, recovery speed, scent, faces, colorways and branded packaging.",
    seoTitle: "Bakery Slow-Rise Squishy Wholesale Manufacturer",
    seoDescription: "Build custom bakery slow-rise squishy assortments with food shapes, recovery options, scent, face artwork and branded retail packaging.",
    alt: "custom bakery food slow rise squishy toys wholesale manufacturer",
    keywords: [
      "food squishy wholesale",
      "slow rise squishy manufacturer",
      "bread squishy toys bulk",
      "bakery squishy assortment",
      "scented squishy OEM",
      "custom dessert squishy",
    ],
    images: images("bakery-slow-rise-squishy-assortment", "/images/products/bakery-slow-rise-squishy-assortment/hero.png"),
    featured: true,
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "adult-desk-sensory-squishy",
    name: "Custom Adult Desk Sensory Squishy",
    category: "Quiet Desk Sensory · Private Label",
    tag: "Kidult Market",
    note: "Minimal pebble-shaped squeeze pieces designed for quiet desk, lifestyle gift and adult sensory collections. Customize form, resistance, color palette, surface finish, gift box and corporate branding without medical claims.",
    seoTitle: "Adult Desk Sensory Squishy Manufacturer",
    seoDescription: "Create private-label adult desk sensory squishies with custom resistance, shapes, color palettes, surface finish and corporate gift packaging.",
    alt: "custom adult desk sensory squishy quiet stress relief toy wholesale",
    keywords: [
      "adult stress relief toy",
      "quiet desk sensory toy",
      "custom desk squishy",
      "private label stress toys",
      "adult sensory product wholesale",
      "OEM squeeze toy manufacturer",
    ],
    images: images("adult-desk-sensory-squishy", "/images/products/adult-desk-sensory-squishy/hero.png"),
    featured: true,
    filterGroup: "squishy",
  },
  {
    slug: "custom-eva-geometric-cutout-squeeze-ball",
    name: "Custom EVA Geometric Cutout Squeeze Ball",
    category: "EVA Stress Ball / OEM-ODM",
    tag: "Color & Logo Custom",
    note: "Custom EVA squeeze balls with an original mix of rounded-triangle cutouts and diagonal slots for school gifts, party favors, promotional programs and sensory-toy assortments. Develop buyer-specified diameters, colorways, logo panels, individual packaging and display-ready mixed packs.",
    seoTitle: "Custom EVA Geometric Cutout Squeeze Ball Manufacturer",
    seoDescription: "Source custom EVA geometric cutout squeeze balls with buyer-specified size, color, logo panel and retail packaging for promotional gifts, party favors and sensory-toy programs.",
    alt: "custom colorful EVA geometric cutout squeeze ball sensory stress toy manufacturer",
    keywords: [
      "EVA squeeze ball manufacturer",
      "custom cutout stress ball",
      "EVA sensory ball manufacturer",
      "colorful squeeze ball OEM",
      "promotional stress ball custom",
      "party favor squeeze toys",
    ],
    images: images(
      "custom-eva-geometric-cutout-squeeze-ball",
      "/images/products/custom-eva-geometric-cutout-squeeze-ball/hero.webp",
    ),
    featured: true,
    filterGroup: "squishy",
  },
  {
    slug: "custom-jumbo-ghost-squishy",
    name: "Custom Jumbo Ghost Squishy",
    category: "Seasonal Squishy / OEM-ODM",
    tag: "Halloween Custom Design",
    note: "Original jumbo ghost slow-rise squishies for Halloween campaigns, party favors, seasonal retail and branded gift programs. Develop a buyer-approved ghost silhouette, face artwork, colors, logo placement, rebound feel and retail packaging without relying on licensed character artwork.",
    seoTitle: "Custom Jumbo Ghost Squishy Manufacturer",
    seoDescription: "Develop original jumbo ghost squishy toys with custom silhouette, facial artwork, slow-rise feel, logo, packaging and seasonal retail assortment options.",
    alt: "custom jumbo ghost squishy slow rise Halloween toy OEM manufacturer",
    keywords: [
      "custom ghost squishy",
      "jumbo Halloween squishy",
      "slow rise ghost toy manufacturer",
      "Halloween stress toy OEM",
      "custom party favor squishy",
      "seasonal squishy toy wholesale",
    ],
    images: images(
      "custom-jumbo-ghost-squishy",
      "/images/products/custom-jumbo-ghost-squishy/hero.png",
    ),
    featured: true,
    filterGroup: "squishy",
  },
  {
    slug: "crystal-clear-cat-paw-squishy",
    name: "Wholesale Crystal Clear Cat Paw Squishy",
    category: "Crystal Jelly Squishy · Wholesale",
    tag: "High Visual Appeal",
    note: "Ice-clear cat paw squishies with glitter bubbles, butterfly details and five bright color options. Designed for sensory retail, gift shops, online marketplaces and collectible assortments, with custom colors, inclusions and packaging available.",
    alt: "wholesale crystal clear cat paw squishy colorful transparent squeeze toys factory supplier",
    keywords: [
      "crystal clear cat paw squishy",
      "transparent paw squeeze toy wholesale",
      "ice clear squishy manufacturer",
      "cat paw sensory toy",
      "wholesale cute squishy toys",
      "custom jelly paw squishy",
    ],
    images: images(
      "crystal-clear-cat-paw-squishy",
      "/images/products/crystal-clear-cat-paw-squishy/hero.png",
    ),
    video: "/videos/crystal-clear-cat-paw-squishy.mp4",
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "glitter-bao-bun",
    name: "OEM Glitter Bao Bun Squishy",
    category: "Glitter Squishy · OEM/ODM",
    tag: "OEM Available",
    note: "Glitter steamer-bun squishy with strong shelf appeal for gift and impulse retail. OEM colors, faces and packaging for Amazon sellers and wholesale importers.",
    alt: "OEM glitter bao bun squishy wholesale Amazon seller retail custom design LINHAO China toy manufacturer",
    keywords: [
      "OEM toy manufacturer",
      "ODM squishy manufacturer",
      "wholesale squishy toys",
      "Amazon seller toys",
      "retail toy wholesale",
      "glitter bao bun squishy OEM",
    ],
    images: images("glitter-bao-bun", "/images/products/glitter-bao-bun/hero.png"),
    featured: true,
    filterGroup: "squishy",
  },
  {
    slug: "glitter-basket-blue",
    name: "OEM Glitter Basket Squishy — Blue",
    category: "Glitter Squishy · Wholesale",
    tag: "Export Bestseller",
    note: "Slow-rise glitter basket — LINHAO's top export SKU with repeat orders. Custom color series and private label for Amazon FBA and distributors.",
    alt: "OEM blue glitter basket squishy export bestseller wholesale Amazon FBA LINHAO China manufacturer",
    keywords: [
      "OEM toy manufacturer",
      "wholesale squishy toys",
      "Amazon FBA toys",
      "export squishy wholesale",
      "retail squishy supplier",
      "glitter basket squishy OEM",
    ],
    images: images("glitter-basket-blue", "/images/products/glitter-basket-blue/hero.png"),
    featured: true,
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "butter-stick",
    name: "OEM Butter Stick Food Squishy",
    category: "Food Squishy · OEM/ODM",
    tag: "Custom Color",
    note: "Viral food-trend stretch squishy with long-format recovery. Custom shapes and colors for Amazon sellers and promotional buyers.",
    alt: "OEM butter stick food squishy wholesale Amazon seller custom color LINHAO China supplier",
    keywords: [
      "OEM toy manufacturer",
      "ODM squishy manufacturer",
      "wholesale squishy toys",
      "Amazon seller toys",
      "food squishy OEM",
      "butter stick squishy wholesale",
    ],
    images: images("butter-stick", "/images/products/butter-stick/hero.png"),
    featured: true,
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "mini-animal-mix",
    name: "OEM Mini Animal Squishy Mix",
    category: "Mini Sensory · Wholesale",
    tag: "Blind Box Ready",
    note: "20+ mini designs for blind bags, party packs and vending. Custom mix and branded bags for Amazon and party favor wholesalers.",
    alt: "OEM mini animal squishy assortment blind box wholesale Amazon seller LINHAO China manufacturer",
    keywords: [
      "OEM toy manufacturer",
      "wholesale squishy toys",
      "Amazon seller toys",
      "blind box squishy wholesale",
      "retail party favor supplier",
      "mini squishy assortment OEM",
    ],
    images: images("mini-animal-mix", "/images/products/mini-animal-mix/hero.png"),
    featured: true,
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "halloween-shiny-bao",
    name: "OEM Halloween Shiny Bao Squishy",
    category: "Seasonal Squishy · OEM/ODM",
    tag: "Blind Box Ready",
    note: "Seasonal blind box line with 6 glitter baozi designs. Custom artwork and PDQ shippers for seasonal retail and Amazon sellers.",
    alt: "OEM Halloween shiny bao squishy blind box wholesale retail Amazon seller LINHAO China manufacturer",
    keywords: [
      "OEM toy manufacturer",
      "wholesale squishy toys",
      "Amazon seller toys",
      "halloween squishy OEM",
      "seasonal retail wholesale",
      "blind box baozi squishy wholesale",
    ],
    images: images("halloween-shiny-bao", "/images/products/halloween-shiny-bao/hero.png"),
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "pu-slow-rise-animal-keychain",
    name: "Custom PU Animal Squishy Keychain — Slow-Rise Blind Box",
    lastModified: "2026-09-26",
    customMaterial: "PU",
    seoDescription: "Custom PU animal squishy keychains for slow-rise blind-box collections. Specify character artwork, colors, assortment mix and branded packaging.",
    seoTitle: "Custom PU Animal Squishy Keychain | Blind Box OEM",
    category: "PU Slow-Rise Squishy · OEM/ODM",
    tag: "Blind Box Ready",
    note: "Develop a custom PU animal squishy keychain collection with slow-rise squeeze feel and animal character directions for blind boxes, vending and collectible retail. Custom artwork, colors, assortments and packaging available.",
    alt: "OEM PU slow-rise animal squishy keychain blind box assortment custom wholesale manufacturer",
    keywords: ["custom PU animal squishy keychain","custom PU animal squishy keychain manufacturer","custom PU animal squishy keychain OEM"],
    images: images(
      "pu-slow-rise-animal-keychain",
      "/images/products/pu-slow-rise-animal-keychain/hero.png",
    ),
    bestseller: true,
    filterGroup: "squishy",
  },
  {
    slug: "custom-pu-fruit-animal-figures",
    name: "Custom PU Fruit and Animal Squishy Figures",
    lastModified: "2026-09-26",
    customMaterial: "PU",
    seoDescription: "Turn fruit and animal artwork into custom PU squishy figures. Specify shape, size, softness, colors, facial details and branded retail packaging.",
    seoTitle: "Custom PU Fruit and Animal Squishy | Original Shape OEM",
    category: "Custom Shape Squishy · OEM/ODM",
    tag: "Any Shape Custom",
    note: "Develop custom PU fruit and animal squishy figures from original drawings, fruit concepts or animal artwork. Shape, size, softness, color, face artwork, logo and retail packaging can be developed for your project.",
    alt: "custom PU slow-rise fruit animal squishy figures made from buyer artwork OEM manufacturer",
    keywords: ["custom PU fruit and animal squishy","custom PU fruit and animal squishy manufacturer","custom PU fruit and animal squishy OEM"],
    images: images(
      "custom-pu-fruit-animal-figures",
      "/images/products/custom-pu-fruit-animal-figures/hero.png",
    ),
    featured: true,
    filterGroup: "squishy",
  },
  {
    slug: "long-leg-fuzzy-character-bag-charm",
    name: "Custom Long-Leg Fuzzy Character Bag Charm",
    category: "Plush Bag Charm · OEM/ODM",
    tag: "Store Bestseller",
    note: "Playful long-leg fuzzy characters designed for collectible bag charm programs, fashion accessories and impulse gifting. Customize the character face, fur color, footwear, hardware, logo tag and retail packaging.",
    alt: "custom long leg fuzzy character plush bag charm keychain wholesale manufacturer",
    keywords: [
      "long leg fuzzy bag charm",
      "custom plush character keychain",
      "wholesale fluffy bag charms",
      "OEM plush keychain manufacturer",
      "collectible bag charm supplier",
      "custom character accessories",
    ],
    images: images(
      "long-leg-fuzzy-character-bag-charm",
      "/images/products/long-leg-fuzzy-character-bag-charm/hero.jpg",
    ),
    featured: true,
    bestseller: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "mini-fuzzy-character-keychain",
    name: "Custom Mini Fuzzy Character Keychain",
    category: "Plush Keychain · Wholesale",
    tag: "High-Volume Style",
    note: "Compact fuzzy character keychains with expressive eyes and mixed fabric details for retail assortments and collectible drops. Private-label colors, accessories, hardware and branded cards are available.",
    alt: "custom mini fuzzy character plush keychain wholesale private label supplier",
    keywords: [
      "mini fuzzy character keychain",
      "wholesale plush keychains",
      "custom fluffy bag charm",
      "private label plush accessories",
      "collectible character charm",
      "OEM keychain manufacturer",
    ],
    images: images(
      "mini-fuzzy-character-keychain",
      "/images/products/mini-fuzzy-character-keychain/hero.jpg",
    ),
    bestseller: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "cherry-plush-bag-charm",
    name: "Custom Cherry Plush Bag Charm",
    category: "Fruit Bag Charm · OEM/ODM",
    tag: "Trend Pick",
    note: "Double-cherry plush bag charm with a soft tactile finish for fashion accessories, seasonal gifting and colorful retail collections. Customize fruit colors, leaf embroidery, size, hardware and packaging.",
    alt: "custom cherry plush bag charm fuzzy fruit keychain wholesale manufacturer",
    keywords: [
      "cherry plush bag charm",
      "fruit keychain wholesale",
      "custom fuzzy cherry charm",
      "OEM fruit plush keychain",
      "fashion bag accessory supplier",
      "private label bag charms",
    ],
    images: images(
      "cherry-plush-bag-charm",
      "/images/products/cherry-plush-bag-charm/hero.jpg",
    ),
    featured: true,
    bestseller: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "bow-fuzzy-ball-bag-charm",
    name: "Custom Bow Fuzzy Ball Bag Charm",
    category: "Character Bag Charm · Wholesale",
    tag: "Collectible Ready",
    note: "A soft round character charm finished with an oversized bow for cute accessory collections and social-first product drops. Develop custom faces, bow patterns, colorways, logo labels and retail cards.",
    alt: "custom bow fuzzy ball character bag charm plush keychain wholesale supplier",
    keywords: [
      "bow fuzzy ball bag charm",
      "cute plush keychain wholesale",
      "custom character bag accessory",
      "collectible plush charm",
      "OEM fuzzy keychain",
      "private label bag charm",
    ],
    images: images(
      "bow-fuzzy-ball-bag-charm",
      "/images/products/bow-fuzzy-ball-bag-charm/hero.jpg",
    ),
    bestseller: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "lucky-persimmon-plush-charm",
    name: "Custom Lucky Persimmon Plush Charm",
    category: "Fruit Gift Charm · OEM/ODM",
    tag: "Giftable Design",
    note: "Bright persimmon-inspired plush charm created for festive gifts, cultural collections and fruit-themed accessory programs. Customize the message tag, fruit color, leaf shape, hardware and gift packaging.",
    alt: "custom lucky persimmon plush charm fruit keychain wholesale supplier",
    keywords: [
      "persimmon plush charm",
      "fruit bag charm wholesale",
      "custom lucky gift keychain",
      "OEM plush fruit accessory",
      "festive promotional charm",
      "private label fruit keychain",
    ],
    images: images(
      "lucky-persimmon-plush-charm",
      "/images/products/lucky-persimmon-plush-charm/hero.jpg",
    ),
    bestseller: true,
    filterGroup: "bag-charms",
  },
  {
    slug: "panda-needle-felting-kit",
    name: "Custom Panda Needle Felting DIY Kit",
    category: "Needle Felting Kit · OEM/ODM",
    tag: "6,500+ Sold Style",
    note: "Beginner-friendly panda needle felting kit for craft retail, gift boxes and creative workshops. Customize the animal design, wool colors, accessories, instruction language, tool set and branded packaging.",
    alt: "custom panda needle felting DIY kit wholesale craft supplier",
    keywords: ["panda needle felting kit", "DIY wool felt kit wholesale", "custom craft kit manufacturer", "beginner felting kit", "OEM needle felt animal kit", "creative gift kit supplier"],
    images: images("panda-needle-felting-kit", "/images/products/panda-needle-felting-kit/hero.jpg"),
    featured: true,
    bestseller: true,
    filterGroup: "diy-crafts",
  },
  {
    slug: "horse-success-embroidery-charm-kit",
    name: "Custom Horse Success Embroidery Charm Kit",
    category: "Embroidery Charm Kit · OEM/ODM",
    tag: "Giftable Craft",
    note: "Traditional horse-themed embroidery charm kit designed for seasonal gifting, cultural merchandise and mindful crafting. Customize the artwork, thread palette, tassel, charm hardware, instruction card and gift packaging.",
    alt: "custom horse success embroidery charm DIY kit wholesale",
    keywords: ["horse embroidery charm kit", "DIY embroidery kit wholesale", "custom Chinese charm kit", "hand embroidery gift kit", "OEM craft kit", "tassel charm DIY kit"],
    images: images("horse-success-embroidery-charm-kit", "/images/products/horse-success-embroidery-charm-kit/hero.jpg"),
    bestseller: true,
    filterGroup: "diy-crafts",
  },
  {
    slug: "capybara-needle-felting-kit",
    name: "Custom Capybara Needle Felting DIY Kit",
    category: "Needle Felting Kit · Wholesale",
    tag: "Trend Character",
    note: "Pocket-size capybara needle felting kit with a playful companion detail for trend-led craft assortments. Customize the character pose, wool colors, accessories, tools, multilingual instructions and retail box.",
    alt: "custom capybara needle felting DIY kit wholesale manufacturer",
    keywords: ["capybara needle felting kit", "capybara craft kit wholesale", "DIY wool felt animal", "custom felting kit", "trend character craft kit", "OEM hobby kit supplier"],
    images: images("capybara-needle-felting-kit", "/images/products/capybara-needle-felting-kit/hero.jpg"),
    featured: true,
    bestseller: true,
    filterGroup: "diy-crafts",
  },
  {
    slug: "capybara-crochet-keychain-kit",
    name: "Custom Capybara Crochet Keychain Kit",
    category: "Crochet Kit · OEM/ODM",
    tag: "6,300+ Sold Style",
    note: "Cute capybara crochet keychain kit for beginners, hobby retailers and social-commerce gift collections. Customize the yarn colors, companion accessory, keychain hardware, instruction language and branded kit packaging.",
    alt: "custom capybara crochet keychain DIY kit wholesale supplier",
    keywords: ["capybara crochet kit", "crochet keychain kit wholesale", "beginner amigurumi kit", "custom yarn craft kit", "OEM crochet animal kit", "DIY gift kit supplier"],
    images: images("capybara-crochet-keychain-kit", "/images/products/capybara-crochet-keychain-kit/hero.jpg"),
    featured: true,
    bestseller: true,
    filterGroup: "diy-crafts",
  },
  {
    slug: "peace-charm-embroidery-kit",
    name: "Custom Peace Charm Embroidery DIY Kit",
    category: "Embroidery Kit · Private Label",
    tag: "Cultural Gift",
    note: "Mountain-and-wave peace charm embroidery kit suited to mindful crafts, travel gifts and cultural retail. Customize the motif, colors, wording, tassel, backing fabric, instruction card and presentation box.",
    alt: "custom peace charm embroidery DIY kit private label wholesale",
    keywords: ["peace charm embroidery kit", "DIY embroidery charm wholesale", "custom cultural craft kit", "mountain wave embroidery", "private label embroidery kit", "mindful craft gift"],
    images: images("peace-charm-embroidery-kit", "/images/products/peace-charm-embroidery-kit/hero.jpg"),
    bestseller: true,
    filterGroup: "diy-crafts",
  },
  {
    slug: "field-landscape-needle-felt-art-kit",
    name: "Custom Field Landscape Needle Felt Art Kit",
    category: "Felt Painting Kit · OEM/ODM",
    tag: "Amazon-Ready",
    note: "Colorful hoop-mounted landscape needle felting kit for adult crafts, home décor and creative gifting. Customize the scenery, hoop size, wool palette, English instructions, tool configuration and marketplace packaging.",
    alt: "custom field landscape needle felt painting DIY kit wholesale",
    keywords: ["landscape needle felting kit", "felt painting kit wholesale", "adult DIY craft kit", "custom wool felt art", "Amazon craft kit supplier", "OEM needle felting picture kit"],
    images: images("field-landscape-needle-felt-art-kit", "/images/products/field-landscape-needle-felt-art-kit/hero.jpg"),
    featured: true,
    filterGroup: "diy-crafts",
  },
  {
    slug: "mood-bunny-plush",
    name: "OEM Long-Ear Mood Bunny Plush",
    category: "Emotional Plush · Wholesale",
    tag: "OEM Available",
    note: "Long-ear mood character for collectible series and mascot IP. Expression variants for retailers and private label programs.",
    alt: "OEM mood bunny plush character series wholesale Amazon seller LINHAO China manufacturer",
    keywords: [
      "OEM plush manufacturer",
      "wholesale plush toys",
      "Amazon seller plush",
      "character plush OEM",
      "retail collectible wholesale",
      "ODM plush manufacturer",
    ],
    images: images("mood-bunny-plush", "/images/real-products/emotion-bunny-plush.jpg"),
    filterGroup: "emotional-gifts",
  },
  {
    slug: "flower-bag-charm",
    name: "OEM Flower Plush Bag Charm",
    category: "Bag Accessories · OEM/ODM",
    tag: "Custom Packaging",
    note: "Lightweight flower clip-on with keyring for bag charm programs. Custom styles and retail cards for accessory brands and Amazon sellers.",
    alt: "OEM flower plush bag charm wholesale Amazon seller keychain accessory LINHAO China supplier",
    keywords: [
      "OEM toy manufacturer",
      "wholesale bag charms",
      "Amazon seller accessories",
      "plush keychain OEM",
      "retail gift wholesale",
      "ODM accessory manufacturer",
    ],
    images: images("flower-bag-charm", "/images/real-products/flower-bag-charm.jpg"),
    filterGroup: "bag-charms",
  },
  {
    slug: "mini-kitty-desk-buddy",
    name: "OEM Mini Kitty Desk Buddy Plush",
    category: "Desk Companion · Wholesale",
    tag: "OEM Available",
    note: "Mini cat desk display for collectible impulse sets. 6–12 SKU series with display trays for gift shops and Amazon sellers.",
    alt: "OEM mini kitty desk buddy plush wholesale Amazon seller collectible LINHAO China manufacturer",
    keywords: [
      "OEM plush manufacturer",
      "wholesale plush toys",
      "Amazon seller toys",
      "desk companion plush OEM",
      "retail collectible wholesale",
      "ODM plush manufacturer",
    ],
    images: images("mini-kitty-desk-buddy", "/images/real-products/mini-kitty-chair.jpg"),
    filterGroup: "plush",
  },
  {
    slug: "light-up-robot",
    name: "OEM Light-Up Robot Gift Toy",
    category: "Interactive Gift · OEM/ODM",
    tag: "Custom Color",
    note: "LED light and movement for higher gift perceived value. Custom shapes and branded boxes for promo distributors and retail chains.",
    alt: "OEM light up robot toy wholesale Amazon seller promotional gift LINHAO China manufacturer",
    keywords: [
      "OEM toy manufacturer",
      "wholesale gift toys",
      "Amazon seller toys",
      "light up toy OEM",
      "promotional toy wholesale",
      "retail novelty supplier",
    ],
    images: images("light-up-robot", "/images/real-products/light-up-robot.jpg"),
    filterGroup: "emotional-gifts",
  },
  {
    slug: "custom-gift-set",
    name: "OEM Custom Retail Gift Set",
    category: "OEM / ODM · Turnkey",
    tag: "OEM Available",
    note: "Turnkey squishy, plush, accessory and packaging in one program. Private label collections for brand owners and Amazon wholesale buyers.",
    alt: "OEM custom retail gift set private label wholesale Amazon seller LINHAO China toy manufacturer",
    keywords: [
      "OEM toy manufacturer",
      "ODM toy manufacturer",
      "wholesale gift sets",
      "Amazon private label toys",
      "retail toy wholesale",
      "turnkey OEM toy supplier",
    ],
    images: images("custom-gift-set", "/images/real-products/catalog-hero.jpg"),
    filterGroup: "oem",
  },
];

export const products: Product[] = productCatalog.map((product) => ({
  ...product,
  minimumOrderQuantity: MINIMUM_ORDER_QUANTITY,
}));
