import type { Product } from "./products";

export const souvenirPath = "/custom-souvenirs-character-merchandise";

const concepts = [
  {
    slug: "custom-original-character-squishy",
    name: "Custom Character Squishy Toys from Your Original Artwork",
    category: "PU Foam / Artist Merchandise",
    note: "What makes fans recognize your character at a glance? For this little courier, the sprout on the mint hood gives the figure its outline, while the yellow satchel tells you what the character does. Send your drawing and mark the details you want to keep when we turn it into a three-dimensional PU foam toy.",
    seoTitle: "Custom Character Squishies from Your Artwork",
    seoDescription: "Turn an original illustration into a PU foam character for your artist shop. Review the pose, expression and packaging. MOQ 1,000 per shape and color.",
    alt: "AI concept of a little courier squishy with a mint green sprout hood and yellow satchel",
    keywords: ["custom character squishies from artwork", "original character merchandise", "artist designed squishy toys", "custom cartoon figure manufacturer"],
  },
  {
    slug: "custom-animal-mascot-squishy",
    name: "Custom Animal Stress Balls for Team and Brand Mascots",
    category: "PU Foam / Mascot Merchandise",
    note: "Turn your animal mascot into a soft PU foam stress ball for a club shop, fan giveaway or company event. The red panda concept has room for a crest between its paws. Send the front and side views of your mascot and the logo as a separate file so we can review the print at its finished size.",
    seoTitle: "Custom Animal Stress Balls | Mascots with Your Logo",
    seoDescription: "Create a custom animal mascot squishy with your team colors and logo. Review a PU foam sample with your crest. From 1,000 pieces per shape and color.",
    alt: "AI concept of a red panda mascot squishy in a teal sports shirt with a sun emblem",
    keywords: ["custom animal stress balls", "custom animal mascot squishies", "branded mascot stress toys", "sports team mascot merchandise", "red panda foam mascot"],
  },
  {
    slug: "custom-museum-vase-stress-toy",
    name: "Custom Ceramic Vase-Shaped Stress Toys for Museum Gift Shops",
    category: "PU Foam / Museum Gift Shop",
    note: "This vase takes its shape and cobalt floral decoration from ceramic art. The proposed toy is a solid piece of soft PU foam. For your collection, choose the flower or pattern visitors should see first, then send a full view of the vessel and a close-up of that motif so we can plan how it wraps around the sides.",
    seoTitle: "Custom Vase Stress Toys for Museum Gift Shops",
    seoDescription: "Adapt a ceramic collection into soft PU foam vase souvenirs. Review the profile, printed motifs and exhibit card. MOQ 1,000 per shape and color.",
    alt: "AI concept of a vase-shaped foam stress toy with cobalt blue flowers on an ivory background",
    keywords: ["custom vase stress toys", "museum gift shop souvenirs", "ceramic inspired foam toys", "custom museum merchandise"],
  },
  {
    slug: "custom-museum-statue-squishy",
    name: "Custom Statue Squishies for Museum Souvenirs",
    category: "PU Foam / Sculpture Souvenirs",
    note: "A seated guardian lion makes a compact desk souvenir. Its sandstone color suggests a carved figure, while the broad paws give the foam version a steady base. Send front and side views of a sculpture you have permission to reproduce and tell us which details visitors recognize from the gallery.",
    seoTitle: "Custom Statue Squishies for Museum Souvenirs",
    seoDescription: "Develop a soft foam sculpture souvenir for an exhibition or museum store. Compare poses, relief and base size. MOQ 1,000 per shape and color.",
    alt: "AI concept of a seated guardian lion in sandstone tones as a foam statue squishy",
    keywords: ["custom statue squishies", "museum sculpture souvenirs", "guardian lion stress toy", "exhibition gift shop merchandise"],
  },
  {
    slug: "custom-landmark-stress-ball",
    name: "Custom Landmark Stress Balls for Tourist Souvenirs",
    category: "PU Foam / City Landmarks",
    note: "In this clock tower design, the teal roof and round dial stand out against the terracotta walls. Which view of your landmark appears on local postcards? Send that view with a side photo and your shelf height so we can suggest the proportions for a freestanding foam souvenir.",
    seoTitle: "Custom Landmark Stress Balls for Tourist Shops",
    seoDescription: "Turn a city landmark into a building-shaped PU foam stress ball. Choose the viewing angle, roof color and city branding. MOQ 1,000 per shape and color.",
    alt: "AI concept of a terracotta clock tower stress ball with a teal roof and prominent clock face",
    keywords: ["custom landmark stress balls", "building shaped stress toys", "city souvenir supplier", "clock tower foam souvenirs"],
  },
  {
    slug: "custom-tourist-bus-stress-ball",
    name: "Custom Tourist Bus Stress Balls for City Gift Shops",
    category: "PU Foam / Sightseeing Souvenirs",
    note: "A turquoise and cream sightseeing bus gives visitors a reminder of the ride. Choose the side of your vehicle that best shows the windows, door and route graphics. If the same bus serves several tours, ask for one foam design with a separate route map for each stop or itinerary.",
    seoTitle: "Custom Tourist Bus Stress Balls for City Gift Shops",
    seoDescription: "Match your sightseeing bus colors, windows and route graphics on a foam souvenir. Ask about printed map inserts. MOQ 1,000 per shape and color.",
    alt: "AI concept of a vintage turquoise and cream single-deck sightseeing bus stress ball",
    keywords: ["custom tourist bus stress balls", "sightseeing bus souvenirs", "tour operator merchandise", "vintage bus stress relievers"],
  },
  {
    slug: "custom-bakery-souvenir-squishy",
    name: "Custom Bakery Squishies for Local Food Souvenirs",
    category: "PU Foam / Local Food Souvenirs",
    note: "A bakery’s signature braid can be as distinctive as its shop sign. For this golden loaf, the pattern of the folds carries the design. Show us your local specialty from above and from the side, then choose whether to tell its story on a printed sleeve or a card inside the toy box.",
    seoTitle: "Custom Bakery Squishies for Local Food Souvenirs",
    seoDescription: "Create a toy version of your bakery’s signature loaf. Match the braid, crust colors and shop artwork in PU foam. MOQ 1,000 per shape and color.",
    alt: "AI concept of a golden braided bread loaf made as a soft bakery souvenir toy",
    keywords: ["custom bakery squishies", "local food souvenir toys", "branded bread squishy", "bakery merchandise supplier"],
  },
  {
    slug: "custom-aquarium-souvenir-squishy",
    name: "Custom Ocean Animal Squishies for Aquarium Gift Shops",
    category: "PU Foam / Aquarium Souvenirs",
    note: "Visitors looking down into a display tray will see this whale shark’s white spots first. At eye level, the wide head and fins stand out. Tell us how your shop will display the toy and share an approved species illustration so we can plan the markings for that view.",
    seoTitle: "Custom Ocean Animal Squishies for Aquarium Shops",
    seoDescription: "Develop a whale shark or other marine animal in soft PU foam for an aquarium store. Plan markings and species cards. MOQ 1,000 per shape and color.",
    alt: "AI concept of a blue whale shark squishy with light spots across its back",
    keywords: ["custom ocean animal squishies", "aquarium gift shop souvenirs", "whale shark squishy toy", "marine animal merchandise"],
  },
  {
    slug: "custom-dinosaur-fossil-stress-toy",
    name: "Custom Dinosaur Fossil Stress Toys for Museums",
    category: "PU Foam / Natural History Gifts",
    note: "A cream dinosaur skeleton stands out against a warm amber slab in this one-piece foam design. Choose which bones to show in relief and which fine lines to print. For an exhibit tie-in, send your approved skeletal drawing and mark the features visitors should be able to find on the toy.",
    seoTitle: "Custom Dinosaur Fossil Stress Toys for Museums",
    seoDescription: "Plan a fossil-shaped PU foam stress toy for a natural history museum. Compare raised bones and printed details. MOQ 1,000 per shape and color.",
    alt: "AI concept of a cream dinosaur skeleton in relief on an amber-colored foam fossil slab",
    keywords: ["custom dinosaur fossil stress toys", "natural history museum gifts", "dinosaur skeleton squishy", "fossil exhibit souvenirs"],
  },
  {
    slug: "custom-character-squishy-blind-box",
    name: "Custom Character Squishy Blind Boxes for Collectible Merchandise",
    category: "PU Foam / Blind Box Collectibles",
    note: "Build a surprise series around an original character like this lavender-hooded cloud sprite. Count each shape and color separately. For example, three designs in one color each start at 3,000 toys in total. Send your character lineup and the mix you want in each display carton so we can check the packing plan.",
    seoTitle: "Custom Character Squishy Blind Boxes for Collectors",
    seoDescription: "Plan a collectible PU squishy series with opaque boxes, character cards and a retail display mix. MOQ 1,000 pieces per shape and color.",
    alt: "AI concept of a cloud sprite squishy in a lavender hood with a star motif",
    keywords: ["custom character squishy blind boxes", "collectible squishy figures", "blind box merchandise manufacturer", "original character mystery toys"],
  },
];

const views = [
  ["hero", "AI concept"],
  ["artwork", "2D to 3D"],
  ["squeeze", "Simulated squeeze"],
  ["series", "Series ideas"],
  ["packaging", "Pack mockup"],
  ["shop", "Shop display"],
];

export const souvenirProducts: Omit<Product, "minimumOrderQuantity">[] = concepts.map((concept) => {
  const base = `/images/products/${concept.slug}`;
  return {
    ...concept,
    tag: "AI concept",
    images: { hero: `${base}/hero.webp`, packaging: `${base}/packaging.webp` },
    gallery: views.map(([view, label]) => ({
      id: view === "hero" ? "made-to-order-concept" : view,
      src: `${base}/${view}.webp`,
      label,
    })),
    customMaterial: "PU",
    madeToOrderConcept: true,
    detailsOnRequest: true,
    lastModified: concept.slug === "custom-animal-mascot-squishy" ? "2026-12-30" : "2026-12-28",
    filterGroup: "squishy",
  };
});

export const souvenirBuyingProfiles = {
  "custom-original-character-squishy": {
    specifications: [
      { label: "Character height", value: "Mark the height from the soles to the top of the hood and the extra height of the sprout. This gives the sculptor a reference for the size of the face." },
      { label: "Satchel detail", value: "A shallow raised bag can sit against the body. The strap can follow the curve of the shoulder as a painted line." },
      { label: "Expression check", value: "Compare the sample with the original drawing from the front and at an angle. Check the distance between the eyes and the tilt of the mouth in both views." },
    ],
    customization: ["Hood and sprout outline", "Painted or raised accessories", "Expression and cheek markings", "Artist credit and illustrated insert"],
    useCases: [
      "An illustrator can pair the courier with a postcard that doubles as the letter the character delivers.",
      "A comic publisher can introduce the same figure at two conventions with a different illustrated card for each city.",
    ],
    buyerBrief: ["Your original drawing and any side or back views", "Overall height and details to preserve", "Color references and units per design", "Insert size, delivery postcode and launch date"],
    packagingAnswer: "Ask for a box tall enough to clear the sprout. For an illustrated postcard, share the finished card size before setting the box width. Check that the card sits behind the character without pushing the hood forward.",
  },
  "custom-animal-mascot-squishy": {
    specifications: [
      { label: "Mascot silhouette", value: "Check the ears, cheek markings and tail against the approved mascot guide. Show how the tail should sit against the body when viewed from behind." },
      { label: "Crest size", value: "Measure the space between the collar and the paws. Ask to compare your full crest with a simplified symbol at the proposed print size." },
      { label: "Color approval", value: "Place the sample beside a team shirt in daylight. Approve the shirt color on the foam and check the edge of the emblem where it curves around the chest." },
    ],
    customization: ["Ear profile and facial markings", "Team shirt and trim colors", "Chest emblem or back number", "Sponsor card or club gift box"],
    useCases: [
      "A club shop can sell a mascot in the home shirt throughout the season and add a dated sleeve for a tournament.",
      "A sponsor can put its campaign message on the card, leaving the mascot’s shirt available for the club crest.",
    ],
    buyerBrief: ["Authorized mascot and crest files", "Shirt color references and proposed figure height", "Units per uniform and preferred logo position", "Sponsor artwork, delivery address and event date"],
    packagingAnswer: "For a stadium shop, ask for a front view of the packed mascot with the shirt visible. Put sponsor names and longer team slogans on a removable sleeve so the chest emblem remains easy to recognize.",
  },
  "custom-museum-vase-stress-toy": {
    specifications: [
      { label: "Vessel profile", value: "Give the height, widest diameter and foot diameter of the proposed souvenir. Indicate whether the mouth should appear as a painted oval or a shallow recess in the solid foam." },
      { label: "Pattern layout", value: "Choose the central flower for the front and mark where the pattern can meet at the back. Include a view of the shoulder if the decoration continues up the neck." },
      { label: "Sample review", value: "Rotate the sample through a full turn. Check the spacing of the flowers and the alignment of any bands around the rim and foot." },
    ],
    customization: ["Rounded or tapered vessel shape", "Rim and neck proportions", "Floral artwork and border colors", "Collection card with object details"],
    useCases: [
      "A decorative arts museum can pair the foam vase with a card that explains the motif on the original ceramic.",
      "A gallery shop can carry one vessel shape across exhibitions and change the printed sleeve to match each show.",
    ],
    buyerBrief: ["Approved vessel views and pattern files", "Toy height, diameter and preferred front", "Color references and quantity for each motif", "Object credit, language versions and opening date"],
    packagingAnswer: "Request a box insert that supports the broad body and leaves space around the neck. A cutout can frame the main flower. Check a packed sample from the front to make sure the cutout aligns with the artwork.",
  },
  "custom-museum-statue-squishy": {
    specifications: [
      { label: "Pose and base", value: "Mark the footprint of the paws and the position of the head above them. If the original sits on a pedestal, say whether the pedestal counts toward the finished height." },
      { label: "Carved features", value: "Circle the curls, brow or paw details that should cast a shadow. Compare a shallow molded pattern with painted accents for finer lines." },
      { label: "Desk test", value: "Set the sample on a flat surface. Check the seated pose from both sides and confirm that the figure stands upright again after a squeeze and full recovery." },
    ],
    customization: ["Seated pose and base shape", "Mane relief and facial features", "Stone-inspired color palette", "Sculpture caption or exhibition sleeve"],
    useCases: [
      "A sculpture gallery can offer a small desk figure beside a postcard of the full-size work.",
      "A heritage site can use a gateway guardian as a souvenir and print the story of its location inside the box.",
    ],
    buyerBrief: ["Authorized front, profile and rear images", "Target height including any pedestal", "Preferred relief details, finish and order quantity", "Caption text, delivery postcode and exhibition dates"],
    packagingAnswer: "Use the footprint of the base to size the recess in a display tray. Check clearance around the ears and mane. For a caption card, leave enough space beside the sculpture for visitors to read it while viewing the figure.",
  },
  "custom-landmark-stress-ball": {
    specifications: [
      { label: "Building outline", value: "Measure the souvenir to the highest point of the roof. Flag narrow spires or projecting ledges for review at the smaller scale." },
      { label: "Clock artwork", value: "Choose a meaningful time for the clock hands, such as the opening hour of the attraction. Specify which sides of the tower need a dial." },
      { label: "Shelf check", value: "Set the foam sample at the intended shelf height and step back. Check that the roofline, clock hands and entrance remain distinct at that distance." },
    ],
    customization: ["Tower height and base width", "Roof, windows and masonry colors", "Dial artwork or city name", "Postcard insert or city map sleeve"],
    useCases: [
      "A visitor center can pair a clock tower with a walking route that starts at the landmark.",
      "A souvenir distributor can plan a skyline collection by specifying the same shelf depth for several buildings.",
    ],
    buyerBrief: ["Views of each visible façade and the roof", "Target height and available shelf depth", "Clock details, city artwork and units per landmark", "Retail pack dimensions, destination and required delivery date"],
    packagingAnswer: "Ask for enough space above the roof to close the carton without pressure on the peak. If visitors will see several landmarks side by side, check the city name at the same height on each box front.",
  },
  "custom-tourist-bus-stress-ball": {
    specifications: [
      { label: "Bus proportions", value: "Supply the vehicle length and a straight side view. Mark the wheel centers and the front door so the window spacing can follow your fleet design." },
      { label: "Route sign", value: "Choose a route number or short destination for the front panel. Put the full itinerary on a map insert where visitors can read the smaller stop names." },
      { label: "Fleet comparison", value: "Compare both sides of the sample with your photographs. Check the stripe at the wheel arches and make sure the door appears on the correct side." },
    ],
    customization: ["Single-deck body and roof profile", "Window spacing and wheel details", "Fleet colors and route sign", "Ticket-style card or folded map"],
    useCases: [
      "A tour operator can offer the bus with a ticket-shaped keepsake at the end of a sightseeing trip.",
      "A transport museum can pair a vintage vehicle with an illustrated map of its original route.",
    ],
    buyerBrief: ["Front, rear and both side views of the bus", "Toy length and fleet color references", "Route graphics and quantities by vehicle design", "Folded map size, destination and first tour date"],
    packagingAnswer: "Request a long box that presents the side of the bus to the shopper. Give the folded dimensions of any route map so the packer can position it under the vehicle without covering the windows or wheels.",
  },
  "custom-bakery-souvenir-squishy": {
    specifications: [
      { label: "Braid pattern", value: "Count the overlapping sections along the loaf and mark the direction of the braid. A top view shows how the two ends finish." },
      { label: "Crust colors", value: "Send a daylight photo showing the darkest ridges and the pale dough between them. Identify which color should dominate the finished toy." },
      { label: "Toy presentation", value: "Review the sample in its retail box with the product name visible. Make sure shoppers can identify it as a foam toy and distinguish it from food on the counter." },
    ],
    customization: ["Loaf length and braid depth", "Toasted ridges and pale folds", "Bakery artwork on the sleeve", "Local recipe story or illustrated card"],
    useCases: [
      "A bakery can sell a miniature version of its best-known loaf at the end of a kitchen tour.",
      "A regional gift shop can stock a series of local specialties with a different bakery story printed on each pack.",
    ],
    buyerBrief: ["Top and side views of your signature bake", "Finished toy size and crust color references", "Shop artwork and quantities per recipe design", "Toy packaging, destination market and delivery date"],
    packagingAnswer: "Ask for a clearly marked toy carton with the bakery’s story on the reverse. A short band around one end can leave the central braid visible. Confirm the required toy labeling for the destination market before printing.",
  },
  "custom-aquarium-souvenir-squishy": {
    specifications: [
      { label: "Fin span", value: "Measure the span from fin tip to fin tip as well as the distance from nose to tail. The wider measurement may determine how many toys fit across a display tray." },
      { label: "Species markings", value: "Mark the rows of spots that should continue onto the fins and the point where the blue back meets the pale underside." },
      { label: "Display angle", value: "Look at the sample from above and from the end of the shelf. Check that the head shape and dorsal fin distinguish the whale shark at both angles." },
    ],
    customization: ["Head width and tail position", "Fin shape and spot pattern", "Back and belly colors", "Species card or aquarium shop tray"],
    useCases: [
      "An aquarium can pair the whale shark with a card showing how visitors can recognize the species in the main tank.",
      "A marine education center can group several foam animals by habitat in a themed counter display.",
    ],
    buyerBrief: ["Approved top and side species references", "Length, fin span and display tray width", "Spot pattern, color palette and quantities per species", "Card artwork, destination market and opening date"],
    packagingAnswer: "For a top-view display, request a tray layout showing space between neighboring fins. For an individual box, check that the side panels clear both fins and the tail when the lid is closed.",
  },
  "custom-dinosaur-fossil-stress-toy": {
    specifications: [
      { label: "Skeleton layout", value: "Set the slab width from the distance between the skull and the tail tip. Leave a visible margin of amber foam around the skeleton." },
      { label: "Bone relief", value: "Mark the skull, ribs and spine on the reference drawing. Decide which parts should be raised and where a printed line can show a narrow gap between bones." },
      { label: "Curator review", value: "Compare the sample with the approved illustration at actual toy size. Check the jaw outline, limb positions and rib spacing before signing off on the exhibit artwork." },
    ],
    customization: ["Slab outline and rounded edges", "Raised and printed bone details", "Stone and skeleton colors", "Specimen card or exhibit guide"],
    useCases: [
      "A natural history museum can offer a fossil souvenir with a matching skeleton diagram on the back of the box.",
      "A dinosaur attraction can build a series around different specimens, with the species name and excavation story on each card.",
    ],
    buyerBrief: ["Approved skeletal drawing and species name", "Slab dimensions and priority relief details", "Bone and rock colors, quantity per specimen", "Exhibit copy, delivery postcode and shop launch date"],
    packagingAnswer: "Ask for a tray that supports the slab around its edges and leaves the skeleton visible. If the pack includes a labeled diagram, check that its orientation matches the skull and tail on the foam design.",
  },
  "custom-character-squishy-blind-box": {
    specifications: [
      { label: "Character count", value: "List each character and color combination on a separate line. Add the number of pieces required for shelf displays and any individually sold boxes before checking the minimum for each version." },
      { label: "Carton mix", value: "For three equally distributed figures in a 12-box display, request four of each. Confirm whether the mix must hold in every carton or across the full order." },
      { label: "Reveal check", value: "Place the tallest figure and the widest figure in the proposed box with their cards. Check the fit and make sure the exterior artwork keeps the figure inside a surprise." },
    ],
    customization: ["Character poses and shared motifs", "Color variants and facial expressions", "Opaque boxes and matching cards", "Display carton size and character mix"],
    useCases: [
      "A creator can launch a series with a shared star motif and give each figure a different illustrated story card.",
      "A collectible store can display one open figure beside sealed boxes and show the complete lineup on the carton lid.",
    ],
    buyerBrief: ["Original lineup and dimensions of each figure", "Quantities per shape and color", "Boxes per display and requested mix per carton", "Card files, destination and release date"],
    packagingAnswer: "Ask for a common opaque box that fits every figure, plus an insert if a smaller figure needs support. Have the packing team match each card to the toy inside. Confirm the box and display carton minimums separately.",
  },
};
