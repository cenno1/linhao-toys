import { souvenirBuyingProfiles, souvenirPath } from "./souvenirs";
import { products, type Product, type ProductFilterGroup } from "./products";

export const FULL_GALLERY_SLUGS = new Set([
  "dessert-cake-pu-squishy-keychain-assortment",
  "fruit-building-block-squishy-assortment",
  "custom-bunny-plush-keychain",
  "custom-teddy-bear-plush-keychain",
  "halloween-pumpkin-candy-corn-squishy",
  "ready-stock-highland-cow-tpr-squishy",
  "glitter-bao-bun",
  "glitter-basket-blue",
  "butter-stick",
  "mini-animal-mix",
  "custom-pu-fruit-animal-figures",
]);

export type ProductGalleryItem = {
  id: string;
  src: string;
  label: string;
};

type ProductBuyingProfile = {
  specifications: ProductSpecification[];
  customization: string[];
  useCases: string[];
  buyerBrief: string[];
  packagingAnswer: string;
};

const productBuyingProfiles: Partial<Record<string, ProductBuyingProfile>> = {
  ...souvenirBuyingProfiles,
  "custom-color-changing-pu-squishy": {
    specifications: [
      { label: "Hand warmth", value: "A thermochromic coating responds to temperature. The mango concept shows a green body that turns yellow where it warms and returns to green as it cools." },
      { label: "Sunlight", value: "A photochromic coating responds to UV light. In the whale concept, the blue back turns purple outdoors while the white belly stays the same." },
      { label: "Glow in the dark", value: "The star illustrates a separate finish. After exposure to light, it gives off a fading glow in the dark. Specify the lighting and viewing conditions for your sample." },
      { label: "Foam feel", value: "Choose the softness and slow-rise feel of the PU foam. Check how the shape recovers separately from how the color returns." },
    ],
    customization: ["Original fruit, animal or mascot shape", "Full surface or selected areas", "Colors before and after activation", "Fixed-color face or logo", "Foam softness and recovery", "Branded bag, card or box"],
    useCases: [
      "A fruit brand can give shoppers a mango mascot that looks riper as it warms in their hands.",
      "An aquarium gift shop can use a sunlight effect on a whale and keep its name on the white belly.",
    ],
    buyerBrief: ["Artwork and target size with the changing area marked", "Preferred effect and two color references", "Quantity per design and color, plus packaging choice", "Destination market, delivery postcode and requested date"],
    packagingAnswer: "Ask for a printed card showing both states and a short instruction for the selected finish. Approve the wording and color references against the finished sample before printing.",
  },
  "custom-forklift-stress-ball": {
    specifications: [
      { label: "Fork position", value: "Measure from the back of the truck to the fork tips. Mark how far the forks should project beyond the mast so we can review their thickness at the proposed toy size." },
      { label: "Side panel", value: "Place the dealer name on the body below the cab. Leave a gap between the first letter and the front wheel arch." },
      { label: "Sample check", value: "Set the sample on a desk and check that the truck sits level. Gently squeeze the fork tips together, release them and check that they line up again." },
    ],
    customization: ["Mast height and fork length", "Fleet colors and printed cab windows", "Dealer name or equipment logo", "Branch card or demonstration kit"],
    useCases: [
      "A material handling dealer can pair the forklift with a demo booking card at a warehouse equipment show.",
      "A distribution center can give visiting suppliers a miniature in the colors of its own fleet.",
    ],
    buyerBrief: ["Front and side photos of your forklift", "Overall length including forks and height to the top of the mast", "Approved dealer artwork, fleet colors and quantity per version", "Kit dimensions, delivery postcode and event date"],
    packagingAnswer: "For a demo kit, reserve space in front of the mast for the full length of the forks. Ask for a packed sample with the booking card behind the cab so the card edge stays clear of the tips.",
  },
  "custom-concrete-mixer-truck-stress-ball": {
    specifications: [
      { label: "Drum angle", value: "A side photo shows how high the drum rises behind the cab. Mark the stripe direction and the end where the chute sits so the miniature matches your fleet." },
      { label: "Company name", value: "Choose whether the lettering follows the drum angle or runs parallel to the road. Compare both layouts at the finished toy size." },
      { label: "Sample check", value: "View the mixer from both sides with its wheels on a table. Check that the lettering faces the right way on each side and that the stripe clears the name." },
    ],
    customization: ["Cab shape and drum angle", "Drum stripe and fleet colors", "One or two printed sides", "Plant contact card or handover box"],
    useCases: [
      "A ready-mix concrete supplier can pair a miniature of its trucks with a dispatch card for new contractor accounts.",
      "A truck dealer can include the mixer in a fleet handover gift for a concrete producer.",
    ],
    buyerBrief: ["Left and right views of your cement mixer truck", "Target length and maximum height over the drum", "Drum artwork, cab color and quantity by fleet design", "Packing preference, destination postcode and handover date"],
    packagingAnswer: "Measure the highest point of the drum before choosing a window box. Ask to see the mixer packed at eye level so you can check that the top edge of the window leaves the whole drum logo visible.",
  },
  "custom-fire-truck-stress-ball": {
    specifications: [
      { label: "Apparatus profile", value: "Use a broadside photo to show the length of the crew cab and the position of the equipment compartments. Pick the features that distinguish your engine at a glance." },
      { label: "Station lettering", value: "Reserve the light side panel for the department name. A short unit number can go on the cab door if you want visitors to recognize a particular truck." },
      { label: "Sample check", value: "Place the foam truck beside a photo of the actual engine. Compare the red and white color split, then check that the compartment outlines leave the lettering clear." },
    ],
    customization: ["Crew cab and roof ladder profile", "Department colors and equipment panels", "Station name or unit number", "Open house souvenir card"],
    useCases: [
      "A fire department can offer a miniature of its own engine at a station open house.",
      "A fire apparatus dealer can present a foam truck in the department’s colors at a vehicle handover.",
    ],
    buyerBrief: ["Side and roof views of the engine", "Target truck length and height including the ladder", "Approved station name, unit number, colors and quantities", "Intended audience, destination market, packing and event date"],
    packagingAnswer: "An individual pack with a header card leaves space for an open house date or a station anniversary. Send the audience age range and destination market so the team can review the pack labeling for your event.",
  },
  "custom-tire-stress-ball": {
    specifications: [
      { label: "Tire proportions", value: "Specify the outside diameter and the width across the tread separately. A wider tread gives the miniature a stockier profile even when the face diameter stays the same." },
      { label: "Print area", value: "The white center is a solid foam face. Mark its diameter on the drawing so you can judge the logo at the size it will actually print." },
      { label: "Sample check", value: "Look straight at the sample and compare the black border around the white center on all sides. Turn it over to check the second design if you requested two prints." },
    ],
    customization: ["Outside diameter and tread width", "Tread groove pattern", "Center color and dealer artwork", "Counter tray or service voucher pack"],
    useCases: [
      "A tire shop can pair a logo stress ball with a seasonal tire change voucher at the service counter.",
      "A tire distributor can show a distinctive tread pattern on a foam giveaway at an automotive trade show.",
    ],
    buyerBrief: ["Straight-on sidewall photo and close-up of the tread", "Target outside diameter, tread width and center diameter", "Artwork for each face and quantities by design and color", "Counter tray or individual pack, postcode and show date"],
    packagingAnswer: "For a counter display, ask for a shallow tray with a recess for each tire. Check that a packed row stays upright with the dealer names facing shoppers when someone removes one sample.",
  },
  "custom-container-ship-stress-ball": {
    specifications: [
      { label: "Ship silhouette", value: "Mark the bow, bridge position and height of the container stacks on a side photo. These features help identify the vessel when its length is reduced to fit a hand." },
      { label: "Hull lettering", value: "Keep the shipping line name on the straight section of the hull. Check where the bow starts to curve so the last letters stay in view from the side." },
      { label: "Sample check", value: "Set the ship on a desk and check that it sits level. View it from above to compare the order of the cargo colors with your approved deck layout." },
    ],
    customization: ["Bow shape and bridge position", "Container rows and cargo colors", "Shipping line name on the hull", "Trade lane map or presentation box"],
    useCases: [
      "A shipping line can mark the first sailing of a new service with a ship in its fleet colors.",
      "A freight forwarder can pair the ship with a map of the ports it serves at a logistics exhibition.",
    ],
    buyerBrief: ["Side and overhead references for the vessel", "Length from bow to stern and height to the top of the bridge", "Hull logo, container color layout and quantity per version", "Route card size, packing format, delivery postcode and sailing date"],
    packagingAnswer: "For a presentation box, ask for an insert that holds the base of the hull. Check the lid clearance above the bridge and tuck the route map behind the vessel so buyers see the company name when the box opens.",
  },
  "custom-coffee-cup-stress-ball": {
    specifications: [
      { label: "Cup profile", value: "Measure the base and lid diameters separately. The difference determines how much the cup tapers and how the logo sits on the front." },
      { label: "Sleeve artwork", value: "The colored band is part of the foam design. Center the café mark between its upper and lower edges and keep the smallest letters on the front." },
      { label: "Counter check", value: "Stand the sample beside your takeaway cup. Compare the lid shape and band height, then check whether the full shop name is visible without turning the toy." },
    ],
    customization: ["Cup taper and lid shape", "Band height and color", "Café stamp or shop name", "Opening day card or gift box"],
    useCases: [
      "A café chain can pair one branded cup with a different opening offer for each store.",
      "Coffee roasters can add a foam cup to a wholesale tasting kit alongside a printed roast guide.",
    ],
    buyerBrief: ["Front and side photos of your takeaway cup", "Target toy height and lid diameter", "Logo file, band color and quantity per version", "Pack type, delivery postcode and opening date"],
    packagingAnswer: "If you plan to include a voucher, send its finished size and say whether it folds. Request a packed sample with the offer behind the cup so the card leaves the logo visible.",
  },
  "custom-passenger-jet-stress-ball": {
    specifications: [
      { label: "Fleet details", value: "Choose the tail symbol, window line or stripe that passengers recognize first. Mark that feature on the artwork so it survives the change to a short, rounded jet." },
      { label: "Airline name", value: "Send separate left and right views. Keep the text readable on both sides and check where the wing meets the lettering." },
      { label: "Launch kit fit", value: "Measure the sample across the wingtips and from the base to the top of the tail. These dimensions determine whether the jet fits the welcome box." },
    ],
    customization: ["Nose and tail profile", "Wing color and window pattern", "Airline name and tail artwork", "Route card or welcome box"],
    useCases: [
      "An airline can present the jet with a souvenir boarding pass for the first flight on a new route.",
      "Airports can pair the same aircraft design with destination cards for a travel trade event.",
    ],
    buyerBrief: ["Authorized livery artwork for both sides and the tail", "Target jet length, wingspan and maximum box height", "Quantity per livery and any destination card versions", "Delivery airport or postcode and launch date"],
    packagingAnswer: "Request an insert that supports the fuselage and leaves room around both wingtips. Close the sample box with the route card in place and check the tail for pressure marks when you reopen it.",
  },
  "custom-excavator-stress-ball": {
    specifications: [
      { label: "Digging arm", value: "The proposed boom, bucket and tracks form one foam shape. A folded arm keeps the front compact and leaves the cab visible from the side." },
      { label: "Dealer logo", value: "Compare a short name above the tracks with a symbol on the rear counterweight. Mark the area that should face visitors at the counter." },
      { label: "Sample check", value: "Set the sample on its tracks and check for rocking. Squeeze the body, release it and look at the narrow area where the boom meets the cab." },
    ],
    customization: ["Cab outline and folded boom position", "Fleet paint and track details", "Side or rear dealer mark", "Individual pack or equipment gift set"],
    useCases: [
      "A dealer can match the foam model to the machine on display at a demonstration day.",
      "A rental company can pair the excavator with a branch contact card for contractor accounts.",
    ],
    buyerBrief: ["Machine photos from the side and rear", "Overall length including the bucket and target height", "Dealer artwork, fleet colors and quantities", "Packing format, delivery postcode and show date"],
    packagingAnswer: "For a display box, specify which side of the cab should face out. Check the total length from the bucket to the rear of the machine so the box closes without pressing the bucket inward.",
  },
  "custom-pill-bottle-stress-ball": {
    specifications: [
      { label: "Foam shape", value: "The cap and bottle form one solid squeeze toy. A short, wide body leaves room for a simple pharmacy mark." },
      { label: "Label design", value: "Keep the band limited to the store logo or a short event message. Leave medicine names, directions and prescription details off the artwork." },
      { label: "Sample check", value: "Read the store name from the front with the bottle upright. Check the narrowest letters against the white band and make sure the pack identifies the item as a foam toy." },
    ],
    customization: ["Bottle proportions and fixed cap profile", "Body and band colors", "Pharmacy logo or event mark", "Toy packaging and store insert"],
    useCases: [
      "A pharmacy chain can include a logo squeeze toy with an invitation to a new store opening.",
      "Pharmacy service providers can hand out the toy with a booth card at an industry convention.",
    ],
    buyerBrief: ["Store logo and brand colors without patient information", "Target height and width including the cap", "Quantities per color and any store card versions", "Packaging artwork, delivery postcode and event date"],
    packagingAnswer: "Choose a gift bag or carton that clearly identifies a foam squeeze toy. Use a separate store card for opening details and avoid packaging that resembles a prescription label.",
  },
  "custom-shipping-container-stress-ball": {
    specifications: [
      { label: "Side panel", value: "Mark the smooth print area on a side drawing before deciding how many ribs to include. Leave a margin at both ends of the company name." },
      { label: "Door end", value: "Use shallow relief for the doors and locking bars. The end stays closed as part of the solid foam shape." },
      { label: "Sample check", value: "Look along the long side at an angle. Check whether a raised rib casts a shadow on the first or last letter, then check both corners after a squeeze." },
    ],
    customization: ["Container proportions and corner radius", "Rib spacing and door details", "One or two printed sides", "Freight route insert or display box"],
    useCases: [
      "A freight forwarder can present a container with a map of a new ocean service at a logistics exhibition.",
      "Terminal operators can give visitors a desk souvenir in the port’s colors after a facility tour.",
    ],
    buyerBrief: ["Target length, width and height of the foam container", "Reference side and door views with logo area marked", "Quantity per color and print layout for each long side", "Packing needs, destination postcode and event date"],
    packagingAnswer: "For a window box, specify the long side you want buyers to see. Compare the window width with the printed name on a packed sample, especially if the first and last letters sit near the corners.",
  },
  "custom-delivery-truck-stress-ball": {
    specifications: [
      { label: "Fleet likeness", value: "Mark the cab height, cargo box length and wheel locations on a side photo. The wheels are part of the foam shape and do not roll." },
      { label: "Side artwork", value: "Lay out both sides with the truck facing opposite directions. Keep the name readable on each side, even if a stripe or arrow changes direction." },
      { label: "Sample check", value: "Inspect the print above the wheels and where the box meets the cab. Check that the edges of a long wordmark stay on the flat panel." },
    ],
    customization: ["Cab and cargo box proportions", "Fleet colors and wheel graphics", "Separate left and right logo layouts", "Individual bag or printed box"],
    useCases: [
      "Freight forwarders can pair a truck with a route card for a logistics exhibition.",
      "Use a vehicle in fleet colors as a desk gift for a new distribution center opening.",
    ],
    buyerBrief: ["Front and side views of the delivery vehicle", "Target length and quantity per color", "Left and right artwork with text direction marked", "Pack type, destination postcode and event date"],
    packagingAnswer: "For a window box, choose the side that should face out. Ask for a packed sample to check the whole logo through the opening before approving the box.",
  },
  "custom-hard-hat-stress-ball": {
    specifications: [
      { label: "Promotional use", value: "A miniature PU foam squeeze toy for construction events. It has no protective function." },
      { label: "Front logo", value: "Keep a compact mark between the molded ridges and above the brim. A long contractor name may read more clearly on a printed card." },
      { label: "Sample check", value: "Look at the sample from desk height. Check if the brim casts a shadow on the lettering or the outside letters curve out of sight." },
    ],
    customization: ["Helmet profile and brim width", "Shell color and ridge details", "Front logo size and contrast", "Event card or branded gift box"],
    useCases: [
      "Builders can pair a helmet with a project card at a groundbreaking.",
      "Equipment suppliers can use a company logo on the helmet and keep booth details on the packaging.",
    ],
    buyerBrief: ["Preferred helmet profile and target width including the brim", "Compact logo and full company name for comparison", "Quantity per color and packing format", "Delivery destination and handout date"],
    packagingAnswer: "For a groundbreaking gift, ask for a box sized to the full brim width. Check lid clearance on the packed sample so the brim stays in shape.",
  },
  "custom-piggy-bank-stress-ball": {
    specifications: [
      { label: "Savings theme", value: "The foam pig uses a painted mark for the coin slot. It has no opening or coin storage." },
      { label: "Side logo", value: "Center the credit union or bank name on the widest part of the body. Leave space between the lettering and the rounded shoulders." },
      { label: "Sample check", value: "View the pig from both sides at counter height. Compare a short symbol with the full name at the proposed print size before choosing one." },
    ],
    customization: ["Body shape and color", "Facial details and decorative slot", "Side logo layout", "Campaign card or individual box"],
    useCases: [
      "Banks can pair one common pig design with branch-specific savings campaign cards.",
      "Credit unions can display a branded pig at a new membership desk and pack the event details separately.",
    ],
    buyerBrief: ["Target length and preferred pig silhouette", "Side logo artwork and quantity per color", "Branch quantities and any separate card designs", "Packing needs, delivery postcode and campaign date"],
    packagingAnswer: "Ask for the same pig in each pack with separate branch cards. List quantities by location so we can check card minimums and quote sorting and packing separately.",
  },
  "custom-food-squishy-fidget-toys": {
    "specifications": [
      {
        "label": "Burger",
        "value": "Choose the bun color and face artwork. Check that the cheese and lettuce layers stay visible when you view the burger through the front of the pack."
      },
      {
        "label": "Fries",
        "value": "The fries and carton form one toy. Check the molded tips against the top of the box so the lid closes without bending them."
      },
      {
        "label": "Soda can",
        "value": "Choose the can color and send your logo. Check that the name reads clearly on the curved front when the can sits beside the burger."
      },
      {
        "label": "Set example",
        "value": "One burger, one fries toy and one soda can per box. For 1,000 boxes, quote 1,000 of each shape in one colorway, plus the cost of packing them together."
      }
    ],
    "customization": [
      "Face artwork and colors for each shape",
      "Logo on the fries carton or soda can",
      "Individual boxes and counter displays",
      "Three-piece gift boxes or blind bags for review"
    ],
    "useCases": [
      "A three-piece meal set for a restaurant promotion",
      "Individually boxed food squishies for toy shop counters",
      "A collectible blind-bag series with a specified mix of designs"
    ],
    "buyerBrief": [
      "Number of complete sets or individual toys per shape and colorway",
      "Target dimensions, face artwork and logo position for each toy",
      "One toy per pack or three together, plus packs per display",
      "Delivery country, postal code and requested arrival date"
    ],
    "packagingAnswer": "The photo shows individual boxes and a counter display. Send the finished pack dimensions, the number of toys per box and the quantity of boxes per display for a packaging quote."
  },
  "house-squishy": {
    "specifications": [
      {
        "label": "Material and feel",
        "value": "Slow-rising polyurethane (PU) foam. Squeeze the house and release it to watch the roof and walls gradually return to shape."
      },
      {
        "label": "Roof shape",
        "value": "The wide charcoal roof leaves a long, smooth panel for a wordmark. The teal roof has a raised chimney, so keep the artwork below it."
      },
      {
        "label": "Cottage design",
        "value": "The round cottage has a textured red roof. For this style, ask about placing a short logo on the yellow wall or on a printed card."
      },
      {
        "label": "Sample review",
        "value": "The images are AI-rendered design references. Check the size, logo contrast and foam recovery on a physical sample before approving production."
      }
    ],
    "customization": [
      "House style and roof color",
      "Logo size and print position",
      "Door and window artwork",
      "Individual packing or printed gift card"
    ],
    "useCases": [
      "Real estate agents can pair a branded house squishy with a key handover card at closing.",
      "Construction companies can use the wide roof for a builder’s name at a model home opening.",
      "Home insurance agencies can print a short logo on the roof and put contact details on a separate card."
    ],
    "buyerBrief": [
      "House style, target dimensions and quantity for each design",
      "Logo artwork, print colors and preferred placement",
      "Packing preferences, delivery postcode, country and event date"
    ],
    "packagingAnswer": "Tell us whether each house will go inside a welcome box or be handed out on its own. Send the box dimensions or card artwork so we can check the fit, including the chimney."
  },
  "stretchable-animal-toys": {
    "specifications": [
      {
        "label": "Construction",
        "value": "Flexible thermoplastic rubber (TPR) shell with sand filling"
      },
      {
        "label": "Cat colors",
        "value": "White with orange stripes, charcoal with green, gray with yellow, and orange with dark stripes"
      },
      {
        "label": "Mixed order",
        "value": "1,000 pieces per style. A mix of 250 cats in each of the four colors meets the minimum."
      },
      {
        "label": "Display size",
        "value": "Ask for the resting length and the height to the tip of the raised tail before sizing a display box."
      },
      {
        "label": "Sample review",
        "value": "The images are AI-enhanced style references. Check the stripe finish and stretch feel on a physical sample."
      }
    ],
    "customization": [
      "Mix of four striped cat colors",
      "Units per display or individual pack",
      "Retail card or box artwork for review"
    ],
    "useCases": [
      "Cat-themed gift collections",
      "Toy shop counter displays",
      "Stretchable animal toy assortments"
    ],
    "buyerBrief": [
      "Quantity of each cat color",
      "Single packs or number of cats per display",
      "Destination country, postal code and delivery date"
    ],
    "packagingAnswer": "Share the color split and counter display size. We can quote for packing that leaves enough room for the upright tail."
  },
  "stretchy-sea-animals": {
    "specifications": [
      {
        "label": "Construction",
        "value": "Flexible thermoplastic rubber (TPR) shell with sand filling"
      },
      {
        "label": "Shark",
        "value": "Golden body with a pale underside, open mouth and forked tail"
      },
      {
        "label": "Other shapes",
        "value": "Speckled dolphin, blue squid and turtle with a raised orange shell"
      },
      {
        "label": "Color and quantity",
        "value": "1,000 pieces per style. Colors can be mixed within the same animal shape."
      },
      {
        "label": "Sample review",
        "value": "The images are AI-enhanced style references. Confirm the colors, dimensions and weight of each animal on the sample."
      }
    ],
    "customization": [
      "Shark-only orders or a selection of animal shapes",
      "Color quantities by shape",
      "Individual packaging or display layout for review"
    ],
    "useCases": [
      "Aquarium gift shops",
      "Marine-themed toy collections",
      "Ocean animal sensory assortments"
    ],
    "buyerBrief": [
      "Number of sharks, dolphins, squid and turtles required",
      "Preferred color mix for each shape",
      "Retail pack count and display dimensions",
      "Delivery postcode and requested arrival date"
    ],
    "packagingAnswer": "Send the animal choices and pack layout. Check clearance around the shark fin, the squid tentacles and the turtle shell when you review a packaging sample."
  },
  "stretchy-noodle-fidget-toys": {
    "specifications": [
      {
        "label": "Material",
        "value": "Thermoplastic rubber (TPR)"
      },
      {
        "label": "Shape",
        "value": "Multiple wavy strands gathered together in one bundle"
      },
      {
        "label": "Colors shown",
        "value": "Pink, green, yellow, red, blue and purple"
      },
      {
        "label": "Mixed order",
        "value": "1,000 pieces per style with colors mixed to your requested quantities"
      },
      {
        "label": "Sample review",
        "value": "The image is an AI-enhanced color reference. Ask for the resting length, strand thickness and bundle weight before approving a sample."
      }
    ],
    "customization": [
      "Color selection and quantities",
      "Number of bundles per pack",
      "Packing and retail label options for quotation"
    ],
    "useCases": [
      "Fidget toy collections",
      "Party favor assortments",
      "Gift shop counter packs"
    ],
    "buyerBrief": [
      "Quantity by color for the wavy bundle style",
      "Required bundle length and number of bundles per pack",
      "Preferred label or retail pack format",
      "Shipping destination and required arrival date"
    ],
    "packagingAnswer": "Send the number of bundles you need in each pack and the preferred mix of colors. We will confirm the pack count and outer carton quantity in the quotation."
  },
  "apple-squishy": {
    "specifications": [
      {
        "label": "Outer shell",
        "value": "Thermoplastic rubber (TPR)"
      },
      {
        "label": "Filling",
        "value": "Petroleum jelly"
      },
      {
        "label": "Red apple",
        "value": "Translucent red with fine glitter and a clear leaf on the stem"
      },
      {
        "label": "Green apple",
        "value": "Bright green with fine glitter and a short clear stem"
      },
      {
        "label": "Color mix",
        "value": "Red and green count toward one combined minimum of 1,000 pieces."
      },
      {
        "label": "Dimensions",
        "value": "Ask for the diameter and overall height including the stem or leaf before choosing a display box."
      }
    ],
    "customization": [
      "Red and green quantities in the same order",
      "Logo artwork and placement review on the curved surface",
      "Single packs or an assorted retail display for quotation"
    ],
    "useCases": [
      "Fruit-themed sensory toy assortments",
      "Toy and gift shop counter displays",
      "Apple-themed promotional gifts"
    ],
    "buyerBrief": [
      "Number of red and green apples, totaling at least 1,000 pieces",
      "Preferred individual packing or display count",
      "Logo artwork and intended position, if needed",
      "Delivery country, postcode and requested arrival date"
    ],
    "packagingAnswer": "Send the number of apples per display and your preferred red and green mix. We will confirm the pack layout, carton quantity and cost in the quote."
  },
  "custom-bull-mascot-stress-toy": {
    specifications: [
      { label: "Material", value: "Polyurethane (PU) foam" },
      { label: "Design reference", value: "Seated blue bull with a white LINHAO logo on the belly (AI-generated concept); final artwork is approved on the physical sample" },
      { label: "Branding brief", value: "Supply your logo artwork, character reference and marked decoration positions for layout review" },
      { label: "Optional QR destination", value: "For requested QR code printing, supply the exact destination URL you want encoded and the preferred code position for artwork review." },
      { label: "QR print review", value: "Check code size, contrast, clear space and curvature at the proposed position. Verify scanning on the decorated physical sample before production approval." },
      { label: "Dimensions and squeeze feel", value: "Confirm height, width, depth, unit weight and squeeze response on the selected sample; no measured dimensions or timed recovery result are specified by the image" },
      { label: "Packing", value: "Confirm individual packing, pieces per retail pack and shipping-carton quantity in the quotation" }
    ],
    customization: [
      "Bull mascot artwork and character proportions for sample review",
      "Body colors and facial artwork placement",
      "Company logo size, colors and decoration position",
      "QR code artwork, exact destination URL and print-area review",
      "Requested dimensions and squeeze feel for sample approval",
      "Individual or branded retail packaging requirements"
    ],
    useCases: [
      "Brand mascot merchandise and corporate gifts",
      "Trade-show and event promotional giveaways",
      "Retail character-toy and novelty gift collections",
      "Promotional projects linking to a brand website or campaign page"
    ],
    buyerBrief: [
      "Your mascot reference or original character artwork",
      "Target height, width and depth, with measurement units",
      "Total quantity, starting at 1,000 pieces, and requested color allocation",
      "Logo artwork with the desired position and print size marked",
      "Exact QR destination URL and preferred code position; include any existing QR artwork",
      "Packing format, pieces per retail pack and artwork requirements",
      "Destination country, postcode and required arrival date"
    ],
    packagingAnswer: "Send the required individual-bag, card or retail-box format and pieces per pack. Confirm artwork, packing costs and shipping-carton details in the quotation. The branding mockup does not specify included packaging."
  },
  "custom-twisted-marshmallow-squishy": {
    "specifications": [
      {
        "label": "Material",
        "value": "Polyurethane (PU) foam"
      },
      {
        "label": "Product shape",
        "value": "Twisted marshmallow-style squeeze toy with rounded spiral ridges and a visible swirl at the ends"
      },
      {
        "label": "Color reference",
        "value": "Pastel pink, light blue and yellow bands; submit your preferred palette and color layout for review"
      },
      {
        "label": "Squeeze response",
        "value": "Slow-rising foam feel; review softness and recovery on the finished sample"
      },
      {
        "label": "Dimensions and weight",
        "value": "Target dimensions and unit weight are confirmed during quotation and sample approval."
      },
      {
        "label": "Packing",
        "value": "Confirm retail packing format, pieces per pack and shipping-carton quantity in the quotation."
      }
    ],
    "customization": [
      "Twisted marshmallow artwork and silhouette review",
      "Pastel color palette and placement review",
      "Requested dimensions for sampling and quotation",
      "Individual or retail packaging requirements for quotation"
    ],
    "useCases": [
      "Toy and gift shop food-themed assortments",
      "Pastel candy and dessert merchandise collections",
      "Online retail squishy toy ranges",
      "Distributor and wholesale novelty-toy programs"
    ],
    "buyerBrief": [
      "Selected twist reference or your own product artwork",
      "Target length, width and height with measurement units",
      "Total order quantity, starting at 1,000 pieces",
      "Preferred pastel colors and their placement on the twist",
      "Required packing format and pieces per retail pack",
      "Destination country, postcode and required arrival date"
    ],
    "packagingAnswer": "Send the individual-bag or retail-box presentation you need and the requested pieces per pack. Confirm packing materials, artwork, costs and shipping-carton quantity in the quotation. The four toys in the reference image are a group display, not a specified four-piece retail set."
  },
  "custom-tpr-kitten-squishy-multipack": {
    "specifications": [
      {
        "label": "Material",
        "value": "TPR (thermoplastic rubber)"
      },
      {
        "label": "Product style",
        "value": "Existing miniature kitten squeeze-toy style; confirm the selected shape and face detail on the sample"
      },
      {
        "label": "Multipack reference",
        "value": "Four cats in a window box, shown in pink, purple, green and orange; final assortment and packing allocation are confirmed in the quotation"
      },
      {
        "label": "Logo",
        "value": "Logo customization supported. Supply artwork, preferred position and size for placement review."
      },
      {
        "label": "Dimensions and construction",
        "value": "Dimensions, unit weight, inner construction and squeeze response are confirmed for the selected sample."
      },
      {
        "label": "Image reference",
        "value": "AI-edited packaging reference and purple kitten appearance reference; approve final toy and carton artwork on the sample"
      }
    ],
    "customization": [
      "Your logo artwork and print-color review",
      "Logo position and size on the selected toy or carton, subject to placement review",
      "Existing kitten style and assortment selection for quotation",
      "Branded packing artwork review for the agreed multipack"
    ],
    "useCases": [
      "Toy and gift shop cat-themed assortments",
      "Branded promotional gift programs",
      "Online retail multipack listings",
      "Distributor and wholesale novelty-toy ranges"
    ],
    "buyerBrief": [
      "Selected kitten appearance and preferred assortment",
      "Total quantity, starting at 1,000 pieces, and requested number of finished multipacks",
      "Logo file with preferred placement and artwork size",
      "Required packing configuration and carton artwork",
      "Target market and any product-specific sample or testing requirements",
      "Delivery country, postcode and required arrival date"
    ],
    "packagingAnswer": "The image shows a four-cat window-box presentation. Confirm the final assortment, pieces per box, logo layout, packing cost and shipping-carton quantity in the quotation. The 1,000-piece MOQ and the number of complete multipacks must be stated separately on the order."
  },
  "custom-tooth-shaped-pu-stress-balls": {
    "specifications": [
      {
        "label": "Material and format",
        "value": "Polyurethane (PU) foam tooth-shaped squeeze toy for promotional gifting"
      },
      {
        "label": "Shape details",
        "value": "Rounded molar crown, molded grooves and broad sides; tooth proportions and an original character face can be reviewed from your artwork"
      },
      {
        "label": "Logo placement",
        "value": "Mark the proposed side, front or back area and artwork size. Review lettering, print colors and readability on the actual curved foam surface."
      },
      {
        "label": "Dimensions and weight",
        "value": "Specify overall height, width and depth. Final dimensions and unit weight are confirmed with the approved sample."
      },
      {
        "label": "Squeeze feel",
        "value": "Custom foam hardness or softness; approve the recovery response on a physical sample. No timed recovery result is supplied by the photos."
      },
      {
        "label": "Image references",
        "value": "White molar appearance and logo-placement reference, plus a separate AI-generated smiling tooth concept for design development"
      }
    ],
    "customization": [
      "Molar outline, crown grooves and target dimensions",
      "Plain white tooth or custom body colors",
      "Original smiling tooth face and character artwork",
      "Clinic or company logo position, size and print-color review",
      "PU foam hardness, softness and recovery response",
      "Individual bags, branded cards and retail-box artwork"
    ],
    "useCases": [
      "Dental-practice branded giveaways",
      "Dental trade-show and distributor promotional programs",
      "Clinic opening events and outreach merchandise",
      "Private-label tooth squishy and novelty gift collections"
    ],
    "buyerBrief": [
      "Select the molar reference, smiling concept or your own tooth drawing",
      "Target overall height, width and depth, with units",
      "Quantity per shape and color, starting at 1,000 each",
      "Your logo or face artwork with placement and size marked",
      "Required foam feel and sample-approval requirements",
      "Packaging choice, delivery postcode and required arrival date"
    ],
    "packagingAnswer": "Individual bags, branded cards and retail boxes can be reviewed for wholesale dental stress ball orders. Confirm the selected packaging, artwork, pieces per pack, shipping-carton quantity and costs in the quotation. The reference image does not specify included packaging."
  },
  "custom-mushroom-pu-squishy-toys": {
    "specifications": [
      {
        "label": "Material and format",
        "value": "Slow-rising polyurethane (PU) foam mushroom squeeze toy; non-electronic construction"
      },
      {
        "label": "Main design reference",
        "value": "Wide red cap with white spots, yellow stem, large eyes and pink cheeks; cap and stem proportions can be reviewed from your artwork"
      },
      {
        "label": "Image references",
        "value": "Red-cap appearance photo, a separate multicolor style sheet and an AI-generated red-cap concept. The concept is not a product photograph."
      },
      {
        "label": "Dimensions and weight",
        "value": "Specify overall height, widest cap width and front-to-back depth. Final dimensions and unit weight are confirmed with the approved sample."
      },
      {
        "label": "Logo placement",
        "value": "Mark a proposed area on the cap or stem. Curvature, cap patterns and face artwork affect the available decoration space."
      },
      {
        "label": "Squeeze feel",
        "value": "Approve softness and slow-rise recovery on a physical PU sample; the reference pictures do not establish a measured recovery time."
      }
    ],
    "customization": [
      "Cap outline, stem shape and target dimensions",
      "Spots, floral-style cap patterns and original face artwork",
      "Cap and stem color combinations",
      "Logo position, size and decoration method review",
      "Softness and slow-rise recovery response for sample approval",
      "Individual bags, retail-box artwork and countertop-display options"
    ],
    "useCases": [
      "Kawaii mushroom and woodland gift collections",
      "Private-label mushroom squishy wholesale ranges",
      "Company-logo stress balls for events and promotions",
      "Character merchandise and novelty retail displays"
    ],
    "buyerBrief": [
      "Select the red-cap reference, a multicolor style or your own drawing",
      "Target height, maximum cap width and depth, with units",
      "Quantity per shape and color, starting at 1,000 each",
      "Cap pattern, face artwork and logo file with placement marked",
      "Softness or squeeze-and-release reference for sampling",
      "Individual packaging and display requirements, destination postcode and arrival date"
    ],
    "packagingAnswer": "Individual bags, retail boxes and countertop displays can be reviewed for a custom mushroom squishy order. Confirm the chosen packaging, artwork, pieces per display, shipping-carton quantity and costs in the quotation. A multicolor reference sheet does not define an included assortment or a stocked display pack."
  },
  "custom-pickle-squishy-stress-balls": {
    "specifications": [
      {
        "label": "Custom manufacturing route",
        "value": "Slow-rising polyurethane (PU) foam; approve the target softness and recovery response on a physical sample"
      },
      {
        "label": "Shape and surface",
        "value": "Rounded pickle or cucumber silhouette with molded bumps; curvature, texture and face details are reviewed against your drawing"
      },
      {
        "label": "Image references",
        "value": "Dark-green handheld appearance reference and a separate AI-generated lighter-green design concept. The concept is not a product photograph."
      },
      {
        "label": "Dimensions and weight",
        "value": "Specify the target length, maximum width and thickness. The images do not provide measured dimensions or unit weight."
      },
      {
        "label": "Logo review",
        "value": "Mark the preferred logo area and size on the drawing. Raised texture, body curvature and face artwork affect the usable decoration area."
      },
      {
        "label": "Packaging",
        "value": "Individual bags, retail boxes and countertop-display artwork can be reviewed; confirm the selected pack, counts and costs with the quotation"
      }
    ],
    "customization": [
      "Original pickle or cucumber outline and target dimensions",
      "Molded bumps, surface texture and body curvature",
      "Green shades and original face artwork",
      "Logo position, size and decoration method review",
      "Softness and slow-rise recovery response for sample approval",
      "Retail labels, individual packing and display artwork"
    ],
    "useCases": [
      "Food-themed novelty and gift-shop collections",
      "Private-label pickle squishy wholesale ranges",
      "Food-brand and restaurant promotional giveaways",
      "Company-logo squeeze toys for events and merchandise"
    ],
    "buyerBrief": [
      "Select the handheld-reference silhouette, the illustrated concept or your own drawing",
      "Target length, widest width and thickness, with units",
      "Quantity per shape and color, starting at 1,000 each",
      "Face artwork and logo file with the intended print area marked",
      "Softness or squeeze-and-release reference for sampling",
      "Individual pack and display requirements, destination postcode and arrival date"
    ],
    "packagingAnswer": "Individual bags, retail boxes and countertop displays can be reviewed for a custom pickle squishy order. Packaging is not pictured as an included item. Confirm the artwork, pack dimensions, pieces per display, shipping-carton quantity and charges in the quotation."
  },
  "custom-jumbo-cookie-squishy-pillow": {
    "specifications": [
      {
        "label": "Shape",
        "value": "Round, oversized cookie with a textured biscuit surface and raised candy dots"
      },
      {
        "label": "Format",
        "value": "Slow-rising squeeze toy in a throw-pillow or back-cushion format"
      },
      {
        "label": "Size and construction",
        "value": "Specify your target diameter and thickness. Confirm the final dimensions, material and weight with the quotation."
      },
      {
        "label": "Wholesale comparison",
        "value": "Quote the uncompressed toy size and the individually packed size separately. Confirm units per outer carton, carton dimensions and gross weight for freight."
      }
    ],
    "customization": [
      "Target pillow diameter and thickness",
      "Candy-dot colors and face artwork to review",
      "Preferred softness and recovery feel for sampling",
      "Retail packing and artwork requirements"
    ],
    "useCases": [
      "Bakery-themed gift collections",
      "Novelty throw pillows",
      "Food-shaped squishy toy ranges"
    ],
    "buyerBrief": [
      "Target uncompressed diameter and front-to-back thickness, with units",
      "Quantity for each design and color; request comparable quantity options",
      "Face artwork, candy-dot colors and a sample or video for the intended squeeze feel",
      "Individual retail pack plus any shelf or display size limit",
      "Destination postcode and required arrival date; request packed dimensions and carton details"
    ],
    "packagingAnswer": "Request the individually packed dimensions, units per outer carton, outer-carton dimensions and gross weight for each cushion size. If space-saving packing is proposed, ask to inspect a sample after unpacking before approving it."
  },
"custom-toast-waffle-pu-squishy-toys": {
  "specifications": [
    {
      "label": "Material",
      "value": "Polyurethane (PU) foam with slow-rise recovery; approve the target softness and recovery response on a physical sample"
    },
    {
      "label": "Food designs shown",
      "value": "Smiling layered toast-sandwich character and round waffle with chocolate-style topping and butter detail"
    },
    {
      "label": "Additional shape references",
      "value": "Bear and character figures on the multi-view sheet illustrate original artwork development options"
    },
    {
      "label": "Dimensions and weight",
      "value": "Customized to the approved design; no measured size or weight is supplied for these references"
    },
    {
      "label": "Recovery demonstration",
      "value": "The original collage shows hand compression. Request an unedited squeeze-and-release video and physical sample for recovery-time approval"
    },
    {
      "label": "Image references",
      "value": "Three English-localized presentation sheets and one original hand-squeeze collage; confirm final details on the approved sample"
    },
    {
      "label": "Packaging",
      "value": "Individual bag, retail box or display packaging can be reviewed for the project; packing counts and artwork are quoted separately"
    }
  ],
  "customization": [
    "Original toast, waffle, cake or character shape",
    "Target dimensions and foam recovery response",
    "Custom colors and face artwork",
    "Logo position and decoration review",
    "Individual packaging and retail display artwork"
  ],
  "useCases": [
    "Bakery-themed gift and novelty collections",
    "Private-label food squishy ranges",
    "Custom character merchandise",
    "Wholesale toy assortments and promotional projects"
  ],
  "buyerBrief": [
    "Front and side artwork or clear reference images",
    "Dimensions and quantity for each shape and color; minimum 1,000 each",
    "Softness and recovery reference or target squeeze video",
    "Face details, logo artwork and color references",
    "Individual pack, retail box or display requirements",
    "Delivery country, postcode and required arrival date",
    "Sample approval and destination-market document requirements"
  ],
  "packagingAnswer": "Individual bags, retail boxes and display artwork can be reviewed for this custom PU project. No fixed packing specification is shown. Confirm packaging dimensions, units per display, shipping-carton quantity and costs in the quotation."
},
  "kawaii-smiley-banana-squishy-toys": {
    specifications: [
      { label: "Construction", value: "TPR outer shell with building block clay and petroleum jelly filling, as confirmed for this catalog collection" },
      { label: "Appearance", value: "Yellow banana shape with a cute printed face and green tips" },
      { label: "Minimum order", value: "1,000 pieces per style; confirm the color and packing split in the quotation" },
      { label: "Retail packing", value: "Individual clear boxes in a banana-themed countertop display; confirm pieces per display and final artwork" },
      { label: "Outer carton options", value: "144 or 288 pieces per shipping carton, as listed in the product information sheet; confirm final allocation and any partial-carton packing" },
      { label: "Dimensions and weight", value: "Request toy dimensions, net unit weight, shipping-carton dimensions and gross weight for the selected packing option" },
      { label: "Squeeze feel", value: "Review filling movement, resistance and recovery on a physical sample; no measured recovery time is specified" },
    ],
    customization: ["Existing smiley banana style", "Color and face-artwork review", "Retail labels and barcodes", "Counter-display artwork review", "Individual box and carton configuration"],
    useCases: ["Kawaii gift-shop collections", "Fruit-themed novelty-store displays", "Wholesale cute squeeze-toy assortments", "Retailers planning countertop impulse displays"],
    buyerBrief: ["Quantity of smiley banana squishies, starting at 1,000 pieces", "Preferred color, face artwork and any label changes", "Individual box and countertop-display requirements", "Preferred outer-carton option and any mixed-shipment request", "Delivery country, postcode and required arrival date", "Sample, age-grade and destination-market document requirements"],
    packagingAnswer: "The catalog image shows individual clear boxes in a banana-themed countertop display. The product information sheet lists outer-carton options of 144 or 288 pieces. Confirm pieces per display, final carton allocation, any partial cartons, artwork and included packing costs in the quotation.",
  },
"caramel-pudding-building-block-clay-squishy": {
  "specifications": [
    {
      "label": "Construction",
      "value": "TPR outer shell with building block clay and petroleum jelly filling; approve the exact composition and feel on the selected sample"
    },
    {
      "label": "Design shown",
      "value": "A caramel pudding character in a clear individual pack, presented in a countertop display marked 12 packs per display box."
    },
    {
      "label": "Size and weight",
      "value": "Request toy dimensions and net unit weight for the selected style"
    },
    {
      "label": "Squeeze feel",
      "value": "Request a squeeze demonstration and physical sample to compare resistance, filling movement and recovery"
    },
    {
      "label": "Packaging",
      "value": "The catalog photograph shows 12 individual packs in a countertop display box. Confirm the final display count and outer shipping carton separately."
    }
  ],
  "customization": [
    "Selected style and color assortment",
    "Retail labeling and barcode requirements",
    "Display artwork feasibility review",
    "Individual packing and shipping-carton configuration"
  ],
  "useCases": [
    "Gift-shop and novelty-store assortments",
    "Food-themed sensory toy displays",
    "Wholesale squeeze-toy collections"
  ],
  "buyerBrief": [
    "Selected style and quantity per color",
    "Individual pack and countertop display requirements",
    "Destination market and receiving date",
    "Barcode, label and display artwork",
    "Sample and product-specific document requirements"
  ],
  "packagingAnswer": "The catalog photograph shows 12 individual packs in a countertop display box. Confirm the final display count and outer shipping carton separately."
},
"sweet-corn-petroleum-jelly-filled-squishy": {
  "specifications": [
    {
      "label": "Construction",
      "value": "TPR outer shell with building block clay and petroleum jelly filling; approve the exact composition and feel on the selected sample"
    },
    {
      "label": "Design shown",
      "value": "A yellow corn cob with molded kernel texture, packed in individual clear bags in a yellow countertop display."
    },
    {
      "label": "Size and weight",
      "value": "Request toy dimensions and net unit weight for the selected style"
    },
    {
      "label": "Squeeze feel",
      "value": "Request a squeeze demonstration and physical sample to compare resistance, filling movement and recovery"
    },
    {
      "label": "Packaging",
      "value": "Individual clear bags and a yellow corn-themed countertop display are pictured. Confirm pieces per display and displays per shipping carton."
    }
  ],
  "customization": [
    "Selected style and color assortment",
    "Retail labeling and barcode requirements",
    "Display artwork feasibility review",
    "Individual packing and shipping-carton configuration"
  ],
  "useCases": [
    "Gift-shop and novelty-store assortments",
    "Food-themed sensory toy displays",
    "Wholesale squeeze-toy collections"
  ],
  "buyerBrief": [
    "Selected style and quantity per color",
    "Individual pack and countertop display requirements",
    "Destination market and receiving date",
    "Barcode, label and display artwork",
    "Sample and product-specific document requirements"
  ],
  "packagingAnswer": "Individual clear bags and a yellow corn-themed countertop display are pictured. Confirm pieces per display and displays per shipping carton."
},
"grape-building-block-clay-squishy": {
  "specifications": [
    {
      "label": "Construction",
      "value": "TPR outer shell with building block clay and petroleum jelly filling; approve the exact composition and feel on the selected sample"
    },
    {
      "label": "Design shown",
      "value": "A purple grape bunch with rounded grape details and a green leaf, shown with individual clear display boxes in a fruit-themed countertop tray."
    },
    {
      "label": "Size and weight",
      "value": "Request toy dimensions and net unit weight for the selected style"
    },
    {
      "label": "Squeeze feel",
      "value": "Request a squeeze demonstration and physical sample to compare resistance, filling movement and recovery"
    },
    {
      "label": "Packaging",
      "value": "Individual clear display boxes and a fruit-themed countertop tray are pictured. Confirm the final count, printed artwork and outer-carton details."
    }
  ],
  "customization": [
    "Selected style and color assortment",
    "Retail labeling and barcode requirements",
    "Display artwork feasibility review",
    "Individual packing and shipping-carton configuration"
  ],
  "useCases": [
    "Gift-shop and novelty-store assortments",
    "Food-themed sensory toy displays",
    "Wholesale squeeze-toy collections"
  ],
  "buyerBrief": [
    "Selected style and quantity per color",
    "Individual pack and countertop display requirements",
    "Destination market and receiving date",
    "Barcode, label and display artwork",
    "Sample and product-specific document requirements"
  ],
  "packagingAnswer": "Individual clear display boxes and a fruit-themed countertop tray are pictured. Confirm the final count, printed artwork and outer-carton details."
},
"custom-shaped-foam-squishy-stress-balls": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam; approve firmness and recovery response on the physical sample"
    },
    {
      "label": "Reference shapes",
      "value": "Unicorn on a crescent moon and flowering cactus in a pot; two separate designs"
    },
    {
      "label": "Size and weight",
      "value": "Custom dimensions and unit weight confirmed during sampling"
    },
    {
      "label": "Surface and details",
      "value": "Approve paint coverage, surface texture and the construction of raised details"
    }
  ],
  "customization": [
    "Original shape and character artwork",
    "Body colors and painted face details",
    "Logo placement and decoration",
    "Foam softness and recovery target",
    "Individual retail packing and carton configuration"
  ],
  "useCases": [
    "Custom promotional gifts",
    "Character merchandise collections",
    "Wholesale novelty toy assortments"
  ],
  "buyerBrief": [
    "Original or authorized artwork and preferred reference",
    "Target dimensions and softness",
    "Quantity per design and color",
    "Logo files and retail packaging brief",
    "Destination market and required arrival date"
  ],
  "packagingAnswer": "Request individual bags, printed boxes or assortment packaging to suit the selected shape. Approve fit, protective packing, labeling and carton quantities with the sample and quotation."
},
  "custom-plush-slow-rise-pu-foam-squishy": {
  "specifications": [
    {
      "label": "Outer shell",
      "value": "Soft plush fabric; confirm pile, color and feel on the selected sample"
    },
    {
      "label": "Core",
      "value": "Slow-rise PU foam; approve firmness and recovery on the assembled sample"
    },
    {
      "label": "Face and trim",
      "value": "Review face construction, seams, ears, bows and other selected details during sampling"
    },
    {
      "label": "Optional attachment",
      "value": "Keyring or bag charm attachment can be reviewed with the design and tested on the sample"
    },
    {
      "label": "Size and weight",
      "value": "Confirm target dimensions and finished unit weight after sampling"
    }
  ],
  "customization": [
    "Original or authorized character artwork",
    "Plush fabric color and texture",
    "Face, ear and trim design",
    "Foam firmness and recovery target",
    "Optional keyring and retail packaging"
  ],
  "useCases": [
    "Character gift collections",
    "Collectible plush assortments",
    "Optional bag charm and keyring programs"
  ],
  "buyerBrief": [
    "Character artwork and target dimensions",
    "Preferred fabric color and pile",
    "Target softness and recovery feel",
    "Quantity per design and optional keyring requirements",
    "Retail packing, destination market and requested delivery date"
  ],
  "packagingAnswer": "Review individual bags, retail boxes, labels and carton configuration with the approved product design. Confirm the packaging and carton quantities in the quotation."
},
"custom-pu-airplane-stress-ball": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam; softness and recovery response confirmed on the selected physical sample"
    },
    {
      "label": "Aircraft references",
      "value": "Red-tail gray-wing airplane and rounded white aircraft with blue windows; separate reference styles"
    },
    {
      "label": "Dimensions and weight",
      "value": "Target length, wingspan, height and unit weight confirmed during sampling"
    },
    {
      "label": "Logo placement review",
      "value": "Mark the intended logo on a top, side or underside view. The usable artwork area is checked against the chosen aircraft shape and dimensions."
    },
    {
      "label": "Construction review",
      "value": "Review wing and tail attachment, surface finish and decoration on the approved sample"
    },
    {
      "label": "Product format",
      "value": "Novelty foam squeeze toy; not a flying aircraft or calibrated exercise device"
    }
  ],
  "customization": [
    "Original aircraft shape and dimensions",
    "Body, wing and tail colors",
    "Logo and aircraft artwork placement",
    "Foam hardness or softness adjustment",
    "Individual packing and branded retail packaging"
  ],
  "useCases": [
    "Aviation-themed promotional gifts",
    "Travel campaign merchandise",
    "Novelty and transport-themed gift assortments"
  ],
  "buyerBrief": [
    "Select the red-tail or rounded-aircraft direction, or send your original drawing",
    "Target body length, total wingspan and height, with units",
    "Quantity per aircraft shape and color, starting at 1,000 each",
    "Logo file plus a marked top or side view showing size, location and orientation",
    "Retail pack, destination postcode and required arrival date; identify the event date if applicable"
  ],
  "packagingAnswer": "Confirm protective packing for wings and tail, individual bags or retail boxes, carton quantity, carton dimensions and gross weight with the quotation."
},
"custom-pu-foam-realistic-fruit-squishy": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam; final material specification and foam feel confirmed on the selected sample"
    },
    {
      "label": "Shown fruit design",
      "value": "Red strawberry with molded seed texture and green leaf details"
    },
    {
      "label": "Squeeze and recovery",
      "value": "Hand compression shown in the reference image; recovery speed and firmness confirmed by sample or video"
    },
    {
      "label": "Dimensions and weight",
      "value": "Custom dimensions and unit weight confirmed during sampling"
    },
    {
      "label": "Product format",
      "value": "Fruit-shaped novelty squeeze toy; non-edible"
    }
  ],
  "customization": [
    "Original fruit shapes and dimensions",
    "Custom fruit colors and surface details",
    "Foam hardness or softness adjustment",
    "Logo and optional scent feasibility review",
    "Individual packing and retail artwork"
  ],
  "useCases": [
    "Fruit-themed gift collections",
    "Novelty and squeeze-toy assortments",
    "Brand promotional projects"
  ],
  "buyerBrief": [
    "Fruit shape reference or original artwork",
    "Target dimensions and preferred foam feel",
    "Quantity per shape and color",
    "Logo and individual packing requirements",
    "Destination market and required receiving date"
  ],
  "packagingAnswer": "Confirm individual packing, protective packaging for leaf and stem details, carton quantity, carton dimensions and gross weight with the quotation."
},
"custom-pu-capsule-blind-box-squishy-series": {
  "specifications": [
    {
      "label": "Toy material",
      "value": "PU foam; sample approval covers softness, recovery response and finish"
    },
    {
      "label": "Series references",
      "value": "Bear bread, fruit characters and ocean animals; final designs confirmed with artwork approval"
    },
    {
      "label": "Packaging concept",
      "value": "Egg-shaped capsules, printed wraps and a coordinated counter display; final contents and counts confirmed in quotation"
    },
    {
      "label": "Dimensions and compatibility",
      "value": "Toy dimensions, capsule size and fit confirmed by sample; vending-machine compatibility requires separate review"
    },
    {
      "label": "Assortment",
      "value": "Design count, quantity split, random packing and any special variants must be agreed before production"
    }
  ],
  "customization": [
    "Original character and theme development",
    "Custom toy shape, colors and face details",
    "Foam hardness, softness and optional scent review",
    "Capsule wraps and counter-display artwork",
    "Assortment and packing configuration"
  ],
  "useCases": [
    "Novelty and gift shop capsule collections",
    "Retail blind box assortments",
    "Seasonal character gift ranges",
    "Brand promotional collections"
  ],
  "buyerBrief": [
    "Chosen series or authorized original character artwork",
    "Quantity per design and color",
    "Toy and capsule dimensions or machine compatibility requirements",
    "Assortment ratio and packing instructions",
    "Display artwork, destination market and required timing"
  ],
  "packagingAnswer": "Capsules, printed wraps and counter displays are a project-specific packaging option. Confirm toy contents, capsule quantity, display count, carton configuration and artwork before ordering."
},
"custom-pu-foam-vehicle-squishy": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam; hardness, softness and recovery response confirmed on the approved sample"
    },
    {
      "label": "Vehicle references",
      "value": "Blue sports car concept and orange-cab box truck style; separate designs"
    },
    {
      "label": "Dimensions and weight",
      "value": "Custom project dimensions and unit weight confirmed during sampling"
    },
    {
      "label": "Construction",
      "value": "Vehicle-shaped squeeze toy; moving wheels or mechanical functions require separate confirmation"
    }
  ],
  "customization": [
    "Original car, truck or transport silhouette",
    "Custom body colors and painted details",
    "Logo and artwork placement",
    "Foam hardness, softness and optional scent",
    "Individual packing and retail box development"
  ],
  "useCases": [
    "Automotive promotional merchandise",
    "Transport and logistics brand gifts",
    "Vehicle-themed novelty toy assortments"
  ],
  "buyerBrief": [
    "Vehicle drawings or authorized design reference",
    "Target dimensions and preferred squeeze feel",
    "Quantity per vehicle shape and color",
    "Logo files and packaging brief",
    "Destination market and requested receiving date"
  ],
  "packagingAnswer": "Individual bags, retail boxes and other packaging can be reviewed for the project. Confirm protective packing, carton quantity, dimensions and gross weight with the quotation."
},
"pu-coffee-cola-cup-slow-rising-squishy": {
  "specifications": [
    {
      "label": "Material and recovery",
      "value": "PU foam with slow-rising squeeze response; confirm softness and recovery speed on the selected sample"
    },
    {
      "label": "Photo styles",
      "value": "Pink whipped-top cup with purple straw detail; blue takeaway cup with black lid"
    },
    {
      "label": "Dimensions and weight",
      "value": "Request height, width and unit weight for the selected style"
    },
    {
      "label": "Product use",
      "value": "Cup-shaped novelty squeeze toy; not a cup for holding drinks"
    }
  ],
  "customization": [
    "Select the cup style and quantity split",
    "Confirm available colors",
    "Review logo or artwork feasibility",
    "Confirm individual packing and carton requirements"
  ],
  "useCases": [
    "Novelty and gift shops",
    "Drink-themed squeeze-toy assortments",
    "Promotional gift projects subject to design review"
  ],
  "buyerBrief": [
    "Preferred cup style and quantity per style",
    "Sample request and desired squeeze feel",
    "Individual packing and labeling requirements",
    "Destination country and postal code",
    "Required receiving date"
  ],
  "packagingAnswer": "The supplied photos show the toys without retail packaging. Confirm individual bags or boxes, carton quantity, carton dimensions and gross weight with the quotation."
},
  "ready-stock-chocolate-bar-squishy": {
    specifications: [
      { label: "Product format", value: "Chocolate-bar-shaped squeeze toy; non-edible" },
      { label: "Availability", value: "Live stock quantity and available variants confirmed before order acceptance" },
      { label: "Sample details", value: "Request the current material specification, dimensions, unit weight and squeeze demonstration for the available item" },
      { label: "Packing", value: "Confirm individual retail packing, pieces per carton, carton dimensions and gross weight with the quotation" },
    ],
    customization: ["Live stock and available variant check", "Quantity and carton allocation", "Current retail packing and label review", "Destination-specific shipping quotation", "Dispatch date confirmed after stock review"],
    useCases: ["Novelty and gift shops", "Food-themed squeeze-toy assortments", "Seasonal retail displays"],
    buyerBrief: ["Requested quantity and preferred available variant", "Destination country and postal code", "Individual packing and retail-label requirements", "Sample or current squeeze-video request", "Required receiving date and preferred shipping method"],
    packagingAnswer: "Request current packing photos, unit-pack details, carton quantity, carton dimensions and gross weight. Confirm any branding request separately; a custom mold or new design is not included in a ready-stock order.",
  },
  "cat-soft-rubber-squishy-toys": {
    specifications: [
      { label: "Style options", value: "Basket kitten with pink bow; tabby kitten with lace collar and mint bow; pink fantasy kitten with decorative tails" },
      { label: "Material and feel", value: "Soft rubber squeeze-toy construction; confirm the exact material specification, softness and recovery on the selected model sample" },
      { label: "Appearance", value: "Expressive kitten faces, molded surface details and style-specific colors; images are presentation references for separate styles" },
      { label: "Dimensions", value: "Request the height, width and unit weight for your selected style" },
      { label: "Accessories", value: "Basket, bow, collar and other decorative accessories are confirmed in the packing list for the chosen style; display props are not assumed included" },
      { label: "Intended product", value: "Novelty squeeze toy and gift item for people; not a pet chew toy. Intended age grade and instructions are confirmed for the selected item" },
    ],
    customization: [
      "Select the basket, lace-collar or fantasy-tail style",
      "Confirm the available colors and quantity split by style",
      "Review individual packing, gift-box and retail-label requirements",
      "Submit branding requests for feasibility and quantity review",
    ],
    useCases: ["Novelty and animal-themed gift shops", "Squeeze-toy and desk-companion assortments", "Seasonal gifting and retail gift sets"],
    buyerBrief: ["Preferred cat style and required quantity per style", "Required dimensions and sample request", "Accessory inclusion and individual packing requirements", "Retail labels or branding requests", "Destination market, intended age range and receiving date"],
    packagingAnswer: "Ask for a style-specific packing list and quotation. Confirm the basket, bow, collar, individual bag or gift box separately; scene decorations in the images are not assumed included.",
  },
"silicone-mushroom-night-light-squishy": {
  "specifications": [
    {
      "label": "Product",
      "value": "Mushroom-shaped silicone night light with a soft-touch exterior and internal lighting/electrical components"
    },
    {
      "label": "Charging",
      "value": "USB rechargeable; connector, input rating, battery capacity and charging accessories confirmed for the chosen model"
    },
    {
      "label": "Controls",
      "value": "Tap control and timer function specified for the range; operation and timer duration confirmed by model"
    },
    {
      "label": "Style references",
      "value": "Mushroom house, red-cap character and seated beige mushroom; photos show separate style options"
    },
    {
      "label": "Wholesale minimum",
      "value": "1,000 pieces for this lamp listing; model/color allocation confirmed in the quotation"
    },
    {
      "label": "Dimensions and light settings",
      "value": "Obtain the selected model specification for size, light appearance, brightness settings and runtime"
    },
    {
      "label": "Packaging and supply",
      "value": "Individual packing, carton configuration, available quantity, sample arrangements and lead time quoted for the selected lamp"
    },
    {
      "label": "Documentation",
      "value": "Review electrical, battery, transport and destination-market documentation for the exact finished lamp; no certificate inferred from appearance"
    }
  ],
  "customization": [
    "Model and color selection subject to confirmation",
    "Logo or packaging requests reviewed against the selected model and quantity",
    "Individual packaging, labels and gift-packing requirements reviewed with the quotation"
  ],
  "useCases": [
    "Bedroom and bedside ambient-light assortments",
    "Dorm-room and desk decorative gifts",
    "Lifestyle gift shops and seasonal home-accessory collections"
  ],
  "buyerBrief": [
    "Preferred mushroom style or supplied reference image",
    "Required quantity from 1,000 pieces and requested model/color split",
    "USB connector and charging-accessory requirements",
    "Required tap-control, timer and light-setting specification",
    "Packaging, destination market and applicable documentation requirements",
    "Delivery destination and required arrival date"
  ],
  "packagingAnswer": "Confirm individual packing, carton quantity, charging accessories and any logo or gift-packaging requests for the chosen model. Do not assume every pictured style includes identical accessories or controls."
},
"custom-pu-cosmetic-tube-squishy-keychain": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam; slow-rising squeeze feel confirmed against the approved physical sample"
    },
    {
      "label": "Design reference",
      "value": "Cosmetic tube silhouette with brand artwork; a novelty toy/accessory rather than a cosmetic container"
    },
    {
      "label": "Brand customization",
      "value": "Original logo, patterns, text layout, colors and packaging; print feasibility reviewed at the selected dimensions"
    },
    {
      "label": "Keychain fittings",
      "value": "Gold-tone chain and clasp shown as a reference; final fitting style, finish and foam connection approved by sample"
    },
    {
      "label": "MOQ allocation",
      "value": "1,000 pieces per shape and per color; one shape in two colors starts at 2,000 pieces"
    },
    {
      "label": "PU sampling",
      "value": "12–15 days; sample shipment, buyer approval and revisions are separate"
    },
    {
      "label": "PU bulk production",
      "value": "25–30 days after sample approval; freight transit is additional"
    },
    {
      "label": "Dimensions and recovery",
      "value": "Dimensions, hand feel, finish and recovery target confirmed for the actual design; no measured recovery seconds or attachment-strength result claimed"
    }
  ],
  "customization": [
    "Original PU silhouette and dimensions",
    "Brand logo, decorative patterns and artwork placement",
    "Custom colors and surface-finish reference",
    "Keychain fittings and attachment construction reviewed by sample",
    "Printed cards, individual bags, retail boxes and branded packaging"
  ],
  "useCases": [
    "Beauty-brand promotional merchandise and launch gifts",
    "Gift-with-purchase accessories for personal-care campaigns",
    "Private-label squishy keychain and bag-accessory collections"
  ],
  "buyerBrief": [
    "Original tube or other shape artwork and preferred dimensions",
    "Logo/vector artwork, patterns, text layout and color references",
    "Quantity per shape and per color, from 1,000 pieces each",
    "Preferred softness, recovery reference and fragrance preference",
    "Chain/clasp style, finish, attachment requirements and intended use",
    "Individual packaging, destination market and requested arrival date"
  ],
  "packagingAnswer": "Discuss individual bags, branded cards, retail boxes and labels with your quotation. Approve the packed sample for artwork, surface contact, fitting protection and attachment presentation."
},
"custom-food-grade-silicone-squishy": {
  "specifications": [
    {
      "label": "Material",
      "value": "Food-grade silicone specified by the supplier; exact grade and supporting documents confirmed for the project"
    },
    {
      "label": "Shape development",
      "value": "Custom molded shapes from your original artwork; rabbit, penguin and mini bus references shown"
    },
    {
      "label": "Minimum order",
      "value": "1,000 pieces; quantity split by design and color confirmed in the quotation"
    },
    {
      "label": "Hand feel and finish",
      "value": "Squeeze feel, surface texture, decoration and cleaning instructions approved on a physical sample"
    },
    {
      "label": "Safety review",
      "value": "Verify material documentation and finished-toy testing for the intended age grade and destination market; no product-specific certificate claimed before review"
    },
    {
      "label": "Packaging choices",
      "value": "Custom individual presentation packing and labeling; discuss reduced-material packing where suitable"
    },
    {
      "label": "Development schedule",
      "value": "Quoted after silicone formulation, shape, decoration and packaging review"
    }
  ],
  "customization": [
    "Original silicone shape, dimensions and molded surface texture",
    "Custom colors, facial artwork and logo placement",
    "Squeeze feel and final finish confirmed by physical sample",
    "Individual bags, printed cards, retail boxes and branded packaging"
  ],
  "useCases": [
    "Private-label silicone sensory toy collections",
    "Animal and vehicle themed novelty gifts",
    "Custom promotional squeeze toys"
  ],
  "buyerBrief": [
    "Original artwork and preferred size",
    "Target hand feel and surface detail",
    "Quantity from 1,000 pieces and design/color mix",
    "Destination market, intended age grade and material/test documentation requirements",
    "Packaging brief and requested delivery date"
  ],
  "packagingAnswer": "Custom individual bags, cards, retail boxes and labels are reviewed with the quotation. Discuss packing that uses less unnecessary material while protecting the product; no broad environmental certification is claimed."
},
"custom-tpr-squishy-3d-accessories": {
  "specifications": [
    {
      "label": "Exterior",
      "value": "TPR; select from available outer-body molds"
    },
    {
      "label": "Filling",
      "value": "Petroleum jelly filling, as specified for this product"
    },
    {
      "label": "3D accessories",
      "value": "Custom 3D-shaped accessories; material, dimensions, position and attachment confirmed by sample"
    },
    {
      "label": "Minimum order",
      "value": "1,000 pieces; design and color allocation confirmed in the quotation"
    },
    {
      "label": "Customization",
      "value": "3D accessory design, available body colors, logo printing, hand feel and packaging"
    },
    {
      "label": "Development schedule",
      "value": "Confirmed after accessory design, outer mold and packaging review"
    }
  ],
  "customization": [
    "Custom 3D accessory shapes from artwork or a 3D reference",
    "Available outer-body molds and custom colors",
    "Logo printing and hand feel",
    "Branded individual packaging and assortment planning"
  ],
  "useCases": [
    "Private-label sensory toy assortments",
    "Dinosaur and animal themed gift collections",
    "Branded promotional squeeze toys"
  ],
  "buyerBrief": [
    "Outer-body mold and preferred dimensions",
    "3D accessory artwork and placement",
    "Order quantity from 1,000 pieces and design/color split",
    "Packaging, destination market and requested schedule"
  ],
  "packagingAnswer": "Custom packaging is available; approve unit packing, labeling and assortment ratios with the quotation."
},
  "custom-pu-cruise-ship-squishy": {
    specifications: [
      { label: "Material", value: "PU foam; final formulation and hand feel approved on a physical sample" },
      { label: "Design status", value: "Design concept rendering, not a finished sample or squeeze-test result" },
      { label: "Shape and finish", value: "Custom cruise ship silhouette, decks, windows, funnel and painted hull artwork" },
      { label: "Softness and recovery", value: "Custom softness or hardness and slow-rising recovery target; exact recovery time by approved physical sample" },
      { label: "Dimensions and weight", value: "Custom specifications confirmed with the quotation and sample" },
      { label: "Scent", value: "Optional scent or no added fragrance, confirmed during sample approval" },
      { label: "Sampling", value: "12–15 days; revisions, approval and sample delivery separate" },
      { label: "Bulk production", value: "25–30 days; freight transit separate" }
    ],
    customization: ["Original ship silhouette, deck layout and molded details", "Hull colors, window details, logo placement and approved artwork", "Softness or hardness, recovery target and optional scent", "Individual bags, branded souvenir boxes, inserts or retail display packaging"],
    useCases: ["Cruise and travel souvenir merchandise", "Nautical gift and museum-shop collections", "Tourism and hospitality promotional gifts", "Private-label vehicle squishy assortments"],
    buyerBrief: ["Ship artwork or an original design reference and preferred dimensions", "Quantity per shape and per color, plus target squeeze feel", "Logo files, hull graphics and preferred packaging", "Destination market, intended age grade and requested delivery date"],
    packagingAnswer: "Individual bags, printed souvenir boxes, inserts and retail display packaging can be developed around the approved dimensions. Confirm packing artwork and the final quote before production."
  },
"custom-croissant-squishy": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam"
    },
    {
      "label": "Shape and texture",
      "value": "Croissant / crescent-shaped bread with layered bakery detail and golden toasted shading"
    },
    {
      "label": "Squeeze and recovery",
      "value": "Soft slow-rising feel; approve the target softness and recovery on a physical sample."
    },
    {
      "label": "Decoration options",
      "value": "Plain baked-color shading or optional chocolate-drizzle design; final decorated finish is confirmed on the approved sample"
    },
    {
      "label": "Scent",
      "value": "Optional custom scent, confirmed against the approved sample"
    },
    {
      "label": "Dimensions and weight",
      "value": "Custom dimensions and weight agreed with the design and quotation"
    },
    {
      "label": "Sampling",
      "value": "12–15 days; sample shipment and delivery time are separate"
    },
    {
      "label": "Bulk production",
      "value": "25–30 days; freight transit is separate"
    }
  ],
  "customization": [
    "Original croissant proportions, dimensions and bakery texture",
    "Golden baked-color shading and optional chocolate-drizzle decoration",
    "Custom colors, logo printing and brand artwork",
    "Retail box, individual bag, hangtag or display packaging"
  ],
  "useCases": [
    "Bakery and coffee-brand promotional merchandise",
    "Food-themed toy and novelty gift collections",
    "Private-label retail squishy assortments",
    "Wholesale bakery-inspired sensory toy programs"
  ],
  "buyerBrief": [
    "Send croissant artwork or shape references and target dimensions",
    "Choose plain shading or chocolate-drizzle decoration",
    "Specify softness, recovery and optional scent requirements",
    "Provide quantity per shape and color, starting from 1,000 pieces each",
    "Share logo artwork, packaging brief, destination and delivery target"
  ],
  "packagingAnswer": "Individual bags, branded retail boxes, hangtags and display packing can be quoted for your croissant design. The supplied photos are shape and finish references; final packaging artwork, construction and cost are approved separately."
},
"custom-crunchy-butter-squishy": {
  "specifications": [
    {
      "label": "Outer material",
      "value": "TPR"
    },
    {
      "label": "Internal filling",
      "value": "Building blocks; custom block or plastic-piece designs can be discussed"
    },
    {
      "label": "Sensory effect",
      "value": "Crunchy, crackling sound produced by squeezing and moving the internal filling"
    },
    {
      "label": "Design",
      "value": "Butter-stick shape with custom body colors and printed artwork"
    },
    {
      "label": "Size and weight",
      "value": "Confirm with the quotation and approved sample; printed butter-label weights are decorative artwork"
    },
    {
      "label": "Order quantity",
      "value": "Confirm quantity, customization and packaging requirements with your quotation"
    }
  ],
  "customization": [
    "Body colors and printed brand artwork",
    "Internal building blocks or other custom plastic pieces, subject to sample approval",
    "Squeeze feel and sound checked through physical sampling",
    "Custom packaging and retail artwork"
  ],
  "useCases": [
    "Branded promotional gifts",
    "Sensory and fidget toy assortments",
    "Novelty gift retail",
    "Wholesale custom squishy collections"
  ],
  "buyerBrief": [
    "Provide your artwork and preferred colors",
    "Specify the desired internal block or plastic-piece design",
    "Share target size, order quantity and destination",
    "Confirm packaging requirements and approve a physical sample"
  ],
  "packagingAnswer": "Custom packaging can be discussed with your order. Send your preferred format, artwork and quantity so we can confirm the packing specification and quotation."
},
"custom-pu-toast-squishy-blind-box": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU"
    },
    {
      "label": "Design references",
      "value": "Honey Butter, Strawberry Cream and Matcha toast characters"
    },
    {
      "label": "Decoration",
      "value": "Custom face artwork, topping shapes, crust shading and painted surface details; final finish approved on physical samples"
    },
    {
      "label": "Paint durability",
      "value": "Agree on handling and flex checks for decorated areas during sample approval; no unverified test result is claimed"
    },
    {
      "label": "Recovery",
      "value": "Specify target squeeze feel and recovery speed against an approved sample"
    },
    {
      "label": "Blind-box program",
      "value": "Individual concealed packs, box artwork, assortment mix and display packing planned for the order"
    },
    {
      "label": "Dimensions",
      "value": "Custom size and weight confirmed with design and quotation"
    },
    {
      "label": "Images",
      "value": "Concept design references; final production and packaging confirmed by sample"
    }
  ],
  "customization": [
    "Original toast character shape and face artwork",
    "Bread texture, crust shading and topping details",
    "Honey, strawberry, matcha or buyer-defined colorways",
    "Paint finish and durability criteria for sample approval",
    "Size, softness and recovery behavior",
    "Custom blind-box artwork, assortment ratios and display packing"
  ],
  "useCases": [
    "Food-themed collectible blind boxes",
    "Custom retail and gift collections",
    "Branded promotional squishy assortments",
    "Bakery-inspired novelty toy programs"
  ],
  "buyerBrief": [
    "Character drawings or reference artwork for each toast variant",
    "Target dimensions and quantity per design, starting from 1,000 pieces",
    "Critical colors, topping shapes and painted details",
    "Desired squeeze feel and recovery reference",
    "Blind-box artwork, variant ratio, destination market and delivery target"
  ],
  "packagingAnswer": "Custom individual blind boxes, insert cards and display cartons can be planned from buyer artwork. The supplied images are design references and do not show finished blind-box packaging; approve a packing sample and final quotation before production."
},
"custom-smiling-burger-squishy":{
  "specifications": [
    {
      "label": "Design",
      "value": "Smiling burger with sculpted bun and layered food details"
    },
    {
      "label": "Customization",
      "value": "Colors, facial artwork, dimensions and packaging reviewed for your project"
    },
    {
      "label": "Material and recovery",
      "value": "PU; squeeze feel and recovery confirmed against the approved sample"
    },
    {
      "label": "Image",
      "value": "AI-prepared design reference; final product subject to sample approval"
    }
  ],
  "customization": [
    "Bun and food-layer colors",
    "Custom facial expression and artwork",
    "Target dimensions for review",
    "Squeeze feel and recovery requirements for sampling",
    "Branding and retail packaging"
  ],
  "useCases": [
    "Food-themed gift collections",
    "Novelty toy retail",
    "Promotional merchandise"
  ],
  "buyerBrief": [
    "Design reference and preferred colors",
    "Facial artwork or branding requirements",
    "Dimensions and order quantity",
    "Material and recovery preferences",
    "Packaging and destination market"
  ],
  "packagingAnswer": "Send your preferred bag, box or display packaging for quotation. Packaging is confirmed for the final design."
},
"custom-tpr-squishy-brand-inserts": {
  "specifications": [
    {
      "label": "Material",
      "value": "TPR"
    },
    {
      "label": "Internal customization",
      "value": "Custom branded building blocks, logo-shaped plastic pieces, flat plastic inserts or other plastic shapes"
    },
    {
      "label": "Squeeze effect",
      "value": "Internal pieces move with the filling when squeezed, creating a flowing visual effect"
    },
    {
      "label": "Reference appearance",
      "value": "Translucent purple cube with contrasting internal pieces"
    },
    {
      "label": "Dimensions and quantity",
      "value": "Confirmed for the selected cube size, insert design and packaging"
    },
    {
      "label": "Packaging reference",
      "value": "Pink and purple window box; final artwork and packing confirmed with quotation"
    }
  ],
  "customization": [
    "Custom branded building blocks inside the squishy",
    "Logo-shaped plastic pieces and flat plastic inserts",
    "Other plastic shapes developed from your artwork",
    "Insert colors, arrangement and quantity for sample review",
    "TPR body color, transparency and dimensions",
    "Custom window-box artwork and retail packaging"
  ],
  "useCases": [
    "Branded promotional gifts",
    "Custom merchandise collections",
    "Novelty and gift retail",
    "Wholesale squeeze-toy assortments"
  ],
  "buyerBrief": [
    "Logo artwork or drawings for the internal plastic pieces",
    "Preferred building blocks, flat inserts or other plastic shapes",
    "Target squishy dimensions, color and quantity",
    "Desired insert movement and squeeze feel",
    "Packaging artwork, destination and delivery requirements"
  ],
  "packagingAnswer": "The images show a printed window-box reference. Custom box artwork and other packing formats can be reviewed; confirm what is included in the quotation."
},
"custom-pu-ice-skate-squishy": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU"
    },
    {
      "label": "Design",
      "value": "Ice skate shape with sculpted laces, stitched-look seams and a rounded skate-shaped base"
    },
    {
      "label": "Colors shown",
      "value": "Mint green, pale yellow, cream and light blue with a sun motif"
    },
    {
      "label": "Dimensions",
      "value": "Custom dimensions reviewed with your design and quotation"
    },
    {
      "label": "Recovery speed",
      "value": "Customizable; agree on the desired squeeze feel and recovery using an approved sample"
    },
    {
      "label": "Product type",
      "value": "Decorative squishy toy; not wearable ice skates or skating equipment"
    }
  ],
  "customization": [
    "Ice skate silhouette and sculpted details",
    "Custom dimensions and color combinations",
    "Surface artwork and logo placement for review",
    "Squeeze feel and recovery speed through sampling",
    "Individual packaging and retail display requirements"
  ],
  "useCases": [
    "Skating-themed gift collections",
    "Winter sports promotional merchandise",
    "Novelty toy and gift retail",
    "Custom branded PU squishy collections"
  ],
  "buyerBrief": [
    "Artwork or reference images",
    "Target dimensions and colors",
    "Quantity starting from 1,000 pieces",
    "Preferred softness and recovery speed",
    "Packaging, destination market and delivery target"
  ],
  "packagingAnswer": "Individual bags, printed boxes and display packing can be reviewed for your design. Confirm the final packaging format and price with the quotation."
},
  "ultra-slow-rising-realistic-pu-food-squishy": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU"
    },
    {
      "label": "Recovery",
      "value": "Ultra-slow rising after compression; confirm the preferred recovery behavior against a physical sample"
    },
    {
      "label": "Touch",
      "value": "Soft, moist-feeling tactile finish designed to evoke the feel of real food"
    },
    {
      "label": "Appearance",
      "value": "Lifelike food forms, textured surfaces and food-inspired colors"
    },
    {
      "label": "Styles shown",
      "value": "Textured bread bun, golden round design, brown square design, strawberry and butter stick"
    },
    {
      "label": "Dimensions",
      "value": "Confirm dimensions and weight for the selected styles with the quotation"
    },
    {
      "label": "Assortment",
      "value": "Select styles and quantities for quotation; the photographs show series options"
    },
    {
      "label": "Product type",
      "value": "Non-edible food-shaped squishy toys"
    }
  ],
  "customization": [
    "Custom food shapes and dimensions for review",
    "Food-inspired colors and surface details",
    "Ultra-slow recovery and softness targets",
    "Moist-feeling tactile finish for sample approval",
    "Printed artwork and branding requirements",
    "Individual packaging and wholesale assortments"
  ],
  "useCases": [
    "Food-themed novelty and gift collections",
    "Bakery and fruit squishy retail assortments",
    "Custom branded food-shape toy projects",
    "Wholesale tactile squeeze-toy collections"
  ],
  "buyerBrief": [
    "Selected food styles or your own design references",
    "Target dimensions and quantity for each style",
    "Preferred ultra-slow recovery and tactile feel",
    "Required colors, texture details and artwork",
    "Packaging format, destination and delivery target"
  ],
  "packagingAnswer": "Individual packaging, printed boxes, display packing and assortment quantities can be discussed for the selected styles. Confirm the final packaging and quotation before ordering."
},
  "premium-custom-pu-character-figure": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU"
    },
    {
      "label": "Design",
      "value": "Custom character shape with clearly defined facial features, cap, clothing and accessory details"
    },
    {
      "label": "Surface finish",
      "value": "Fine painted details, contrasting color areas and silver-tone decorative accents on the photographed reference"
    },
    {
      "label": "Appearance customization",
      "value": "Character form, facial expression, outfit, colors and artwork developed from your design brief"
    },
    {
      "label": "Recovery speed",
      "value": "Customizable; confirm the required recovery behavior against a physical sample"
    },
    {
      "label": "Size",
      "value": "Specify your target dimensions for design review and quotation"
    }
  ],
  "customization": [
    "Original character shape and facial expression",
    "Outfit, cap and sculpted accessory details",
    "Color scheme and surface decoration",
    "Custom artwork and print placement",
    "Recovery speed confirmed through sampling",
    "Dimensions and packaging requirements for review"
  ],
  "useCases": [
    "Custom character and mascot merchandise",
    "Brand and promotional gift projects",
    "Character-led retail collections",
    "Wholesale custom PU toy programs"
  ],
  "buyerBrief": [
    "Character artwork or clear reference images",
    "Target size and quantity, starting from 1,000 pieces",
    "Required colors and critical paint details",
    "Preferred recovery speed or a reference video",
    "Packaging requirements, destination and target delivery date"
  ],
  "packagingAnswer": "Send your preferred individual bag, printed box, insert or retail display requirements. The packaging format and quotation are confirmed for your design."
},
  "custom-pu-high-rebound-ball": {
    "specifications": [
      {
        "label": "Material",
        "value": "PU with high elasticity"
      },
      {
        "label": "Size",
        "value": "Custom ball sizes available; specify your required diameter for quotation"
      },
      {
        "label": "Colors",
        "value": "Custom colors available; red, blue, green, yellow, orange and pink are shown"
      },
      {
        "label": "Design",
        "value": "Colorful outer surface with contrasting black circular details"
      },
      {
        "label": "Rebound and feel",
        "value": "Confirm the required elasticity, squeeze feel and rebound against an approved sample"
      },
      {
        "label": "Branding and packaging",
        "value": "Logo placement, labels and packing options subject to artwork and quotation"
      }
    ],
    "customization": [
      "Custom ball diameter and size",
      "Custom colors and mixed-color assortments",
      "Elasticity and rebound requirements for sample review",
      "Logo and branding options for feasibility review",
      "Private-label cards, bags or boxes",
      "Retail assortment and outer-carton packing"
    ],
    "useCases": [
      "Toy and novelty retail assortments",
      "Promotional and branded gift programs",
      "Recreational play",
      "Wholesale mixed-color ball collections"
    ],
    "buyerBrief": [
      "Target diameter and required quantity",
      "Preferred colors or color references",
      "Desired elasticity and rebound sample",
      "Logo artwork and packaging preferences",
      "Destination market and required delivery date"
    ],
    "packagingAnswer": "Contact us to discuss individual bags, retail boxes, display packing, labels and outer-carton requirements. Packaging availability and pricing are confirmed with the quotation."
  },
  "pu-wrist-reflex-training-ball": {
    specifications: [
      { label: "Ball material", value: "PU material with good elasticity, as confirmed by the owner; final feel and rebound confirmed against the approved sample" },
      { label: "Training format", value: "Ball connected to a wrist strap by an elastic return cord" },
      { label: "Colors shown", value: "Blue, yellow, red, pink and multicolor directions; final color mix confirmed with the order" },
      { label: "Dimensions", value: "Ball diameter, cord length and wrist-strap dimensions confirmed with the quotation" },
      { label: "Use direction", value: "Hand-eye coordination practice, reaction drills and light recreational training" },
      { label: "Packaging", value: "Unit protection, label, retail box or display packing confirmed with the quotation" },
    ],
    customization: [
      "Ball color and mixed-color assortment",
      "Ball diameter and target elasticity",
      "Elastic cord length and return feel",
      "Wrist-strap color, size and construction",
      "Logo, label and warning artwork",
      "Individual bag, retail box or display packing",
    ],
    useCases: [
      "Hand-eye coordination practice",
      "Reaction and reflex drills",
      "Light recreational training",
      "Sports, novelty and gift retail assortments",
    ],
    buyerBrief: [
      "Required quantity and destination market",
      "Preferred colors and assortment ratio",
      "Target ball diameter and elasticity reference",
      "Cord length and wrist-strap requirements",
      "Packing, labels and requested delivery timing",
    ],
    packagingAnswer: "The supplied image shows each ball paired with a black wrist strap and elastic return cord. Confirm unit protection, strap-and-cord arrangement, labels, retail box or display packing and outer-carton details with the quotation.",
  },
  "christmas-mystery-dumpling-squishy-advent-calendar": {
    specifications: [
      { label: "Calendar format", value: "24-gift Christmas countdown calendar; final contents and tray layout confirmed with the order" },
      { label: "Designs shown", value: "Dumpling and bao-bun characters, Santa hats, reindeer antlers, scarves and a mixed festive squeeze-toy assortment" },
      { label: "Material and feel", value: "Material, filling if applicable, softness and rebound confirmed against the approved sample" },
      { label: "Dimensions", value: "Individual toy dimensions and calendar-box size confirmed with the quotation" },
      { label: "Packaging shown", value: "Christmas window-opening calendar box; English and Polish-language artwork references are pictured" },
      { label: "Assortment", value: "The assortment photograph and packaging illustrations show different mixes; confirm the exact 24-piece selection before ordering" },
    ],
    customization: [
      "24-piece character and color selection",
      "Window-opening calendar box and internal tray",
      "Packaging language and seasonal artwork",
      "Toy dimensions, material and squeeze feel",
      "Logo, barcode and retail labeling requirements",
      "Unit protection and outer-carton configuration",
    ],
    useCases: [
      "Christmas countdown gift programs",
      "Seasonal toy-store and gift-shop ranges",
      "Holiday novelty and collectible assortments",
      "Online Christmas gift-set retail",
    ],
    buyerBrief: [
      "Required number of calendar sets and destination market",
      "Preferred 24-piece character and color mix",
      "Target toy size, material and squeeze feel",
      "Packaging language, artwork and labeling requirements",
      "Required receiving date and delivery destination",
    ],
    packagingAnswer: "The images show a 24-gift Christmas calendar format with window-opening packaging. English and Polish artwork references and a separate assortment photograph are provided. Confirm the final language, artwork, tray, exact 24-piece mix and outer-carton packing with the quotation.",
  },
  "christmas-pu-squishy-toy-assortment": {
    specifications: [
      { label: "Material", value: "PU material stated by the owner; final material and finish confirmed against the approved sample" },
      { label: "Designs shown", value: "Snowman, Christmas tree cake, wreath, bow cake, house and paw-style holiday directions" },
      { label: "Assortment", value: "Final design mix, colors and quantity ratio confirmed with the quotation" },
      { label: "Feel and rebound", value: "Softness and recovery target confirmed on the approved sample" },
      { label: "Packaging", value: "Individual protection, gift packing or display presentation confirmed with the quotation" },
    ],
    customization: [
      "Christmas character and dessert design mix",
      "Red, green, white and buyer-specified colorways",
      "Surface decoration and printed details",
      "Size, softness and rebound target",
      "Assortment ratio and seasonal display packing",
      "Private-label card, bag or gift box",
    ],
    useCases: [
      "Christmas gift and novelty programs",
      "Seasonal retail displays",
      "Holiday party-favor assortments",
      "Gift shops and online seasonal sellers",
    ],
    buyerBrief: [
      "Required quantity and destination market",
      "Selected Christmas designs and mix ratio",
      "Target size and squeeze reference",
      "Packing, labels and display requirements",
      "Requested delivery window",
    ],
    packagingAnswer:
      "The supplied image shows a mixed Christmas sample presentation. Confirm individual protection, gift box, display tray, labels and outer-carton requirements with the quotation.",
  },

  "sesame-braided-bread-pu-squishy": {
    specifications: [
      { label: "Material", value: "PU material stated by the owner; final material and coating confirmed against the approved sample" },
      { label: "Design", value: "Braided toasted bread form with black and white sesame-style decoration" },
      { label: "Reference size", value: "10 × 5.5 × 5.5 cm shown in the supplied image; production tolerance confirmed with the sample" },
      { label: "Presentation shown", value: "Paper baking tray shown; final unit protection and retail packing confirmed with the quotation" },
      { label: "Feel and rebound", value: "Softness and recovery target confirmed on the approved sample" },
    ],
    customization: [
      "Bread shape and braided surface detail",
      "Toast color shading and sesame-style decoration",
      "Target dimensions and squeeze feel",
      "Paper tray, protective bag or retail box",
      "Logo label and barcode",
      "Mixed bakery-series assortment",
    ],
    useCases: [
      "Bakery-themed novelty assortments",
      "Food sensory toy programs",
      "Gift shops and impulse retail",
      "Online novelty sellers",
    ],
    buyerBrief: [
      "Required quantity and destination market",
      "Target size and softness reference",
      "Color and surface-decoration confirmation",
      "Unit packing and labeling requirements",
      "Requested timing",
    ],
    packagingAnswer:
      "A paper baking tray is visible in the supplied image. Confirm protective bag, tray print, retail box, label and outer-carton requirements with the quotation.",
  },

  "dessert-cake-pu-squishy-keychain-assortment": {
    specifications: [
      { label: "Material", value: "PU material stated by the owner; final material and coating confirmed against the approved sample" },
      { label: "Designs shown", value: "Chocolate pudding, pink strawberry cake, brown sweet biscuit and blue strawberry roll-cake directions" },
      { label: "Accessories shown", value: "Clear zip-style cover with keyring, bell or flower-shaped charm details; final hardware confirmed with the quotation" },
      { label: "Assortment", value: "Final design mix, colors and quantity ratio confirmed with the quotation" },
      { label: "Feel and rebound", value: "Size, softness and recovery target confirmed on the approved sample" },
    ],
    customization: [
      "Dessert design and color assortment",
      "Cream, fruit and drizzle decoration",
      "Keyring, bell and charm hardware",
      "Clear protective cover color and stitching",
      "Size, softness and rebound target",
      "Private-label card, bag or retail box",
    ],
    useCases: [
      "Food-themed bag charms and keychains",
      "Dessert novelty assortments",
      "Gift shops and accessory retailers",
      "Online impulse and collectible programs",
    ],
    buyerBrief: [
      "Required quantity and destination market",
      "Selected dessert designs and mix ratio",
      "Keyring, bell and charm requirements",
      "Target size and squeeze reference",
      "Packing, labels and requested timing",
    ],
    packagingAnswer:
      "The supplied photos show clear zip-style protective covers and accessory hardware. Confirm cover construction, backing card, labels, retail box and outer-carton requirements with the quotation.",
  },

  "chocolate-drizzle-cream-cake-pu-squishy": {
    specifications: [
      { label: "Material", value: "PU material stated by the owner; final material and coating confirmed against the approved sample" },
      { label: "Design", value: "Square cream-cake direction with pink textured cream, chocolate-colored drizzle and colorful decorations" },
      { label: "Decoration", value: "Final cream texture, drizzle pattern and decorative mix confirmed against the approved sample" },
      { label: "Feel and rebound", value: "Size, softness and recovery target confirmed on the approved sample" },
      { label: "Packaging", value: "Individual protection and retail presentation confirmed with the quotation" },
    ],
    customization: [
      "Cake shape and cream texture",
      "Drizzle color and pattern",
      "Decorative piece color mix",
      "Size, softness and rebound target",
      "Protective bag, card or retail box",
      "Private-label artwork and barcode",
    ],
    useCases: [
      "Bakery-themed novelty assortments",
      "Food sensory toy programs",
      "Gift shops and impulse displays",
      "Online novelty sellers",
    ],
    buyerBrief: [
      "Required quantity and destination market",
      "Target size and squeeze reference",
      "Cream, drizzle and decoration requirements",
      "Packing and label requirements",
      "Requested timing",
    ],
    packagingAnswer:
      "Confirm individual protective packing, backing card or retail-box presentation, labels and outer-carton requirements with the quotation.",
  },


  "aurora-glitter-strawberry-slow-rise-squishy": {
    specifications: [
      { label: "Design direction", value: "Translucent strawberry form with aurora glitter flakes" },
      { label: "Color assortment", value: "Four-color assortment stated; final colors and ratio confirmed with the quotation" },
      { label: "Fill direction", value: "Maltose-style fill stated by the owner; exact composition confirmed against the sample" },
      { label: "Rebound", value: "Slow-rise direction; recovery target confirmed on the approved sample" },
      { label: "Packaging", value: "Individual protective packing or buyer-specified retail presentation confirmed with the quotation" },
    ],
    customization: [
      "Four-color assortment and color ratio",
      "Aurora glitter-flake appearance",
      "Strawberry shape and stem details",
      "Softness and slow-rise rebound target",
      "Individual or mixed-SKU packing",
      "Private-label card, bag or retail box",
    ],
    useCases: [
      "Fruit-themed sensory assortments",
      "Novelty and gift retail",
      "Color-mix impulse displays",
      "Stress-relief toy programs",
    ],
    buyerBrief: [
      "Required quantity and destination market",
      "Four-color selection and ratio",
      "Target size and rebound reference",
      "Glitter appearance and fill confirmation",
      "Packaging, labels and requested timing",
    ],
    packagingAnswer:
      "The supplied image shows loose product samples. Confirm individual protective packing, labels, display or retail-box requirements with the quotation.",
  },

  "fruit-building-block-squishy-assortment": {
    specifications: [
      { label: "Designs shown", value: "Potato, strawberry, cheese cube and wedge, plus a white ball with colored building-block pieces" },
      { label: "Sound and feel", value: "Supplied visuals show a crunchy sound and soft squeeze direction; confirm the exact internal construction, sound response and hand feel on the approved sample" },
      { label: "Packing shown", value: "Clear potato unit box and countertop display presentation shown; final unit and outer-carton configuration confirmed with the quotation" },
    ],
    customization: [
      "Food shape and assortment mix",
      "Surface color, texture and decorative details",
      "Target firmness and crunchy sound direction",
      "Unit box, assortment pack or display presentation",
      "Artwork, label and barcode requirements",
    ],
    useCases: ["Novelty toy retail", "Sensory and desk-toy ranges", "Gift and impulse displays", "Food-themed assortments"],
    buyerBrief: ["Required quantity", "Preferred designs and ratio", "Target size and squeeze feel", "Sound requirement", "Destination country", "Required packaging", "Requested receiving date"],
    packagingAnswer: "The replacement visuals show a clear potato unit box and a countertop display tray. Confirm the selected design mix, printed artwork, unit pack, display quantity, label or barcode requirement and outer-carton configuration with the quotation.",
  },
  "custom-bunny-plush-keychain": {
    specifications: [
      { label: "Product type", value: "Bunny plush keychain and bag charm with two character and outfit directions shown" },
      { label: "Material", value: "Confirm the outer fabric, pile, filling and hand feel during sampling or quotation" },
      { label: "Attachment", value: "Keyring, clip, chain or loop configuration is confirmed for the selected design and intended use" },
    ],
    customization: [
      "Rabbit proportions, ear shape and expression",
      "Fabric color, pile and filling",
      "Facial embroidery and outfit details",
      "Keyring, clip, chain or loop hardware",
      "Woven label, hang card, bag or gift-box packaging",
    ],
    useCases: ["Fashion bag accessories", "Gift and seasonal collections", "Collectible plush ranges", "Promotional merchandise"],
    buyerBrief: ["Required quantity", "Rabbit artwork or preferred reference", "Target size", "Fabric and color direction", "Hardware choice", "Destination country", "Required packaging", "Requested receiving date"],
    packagingAnswer: "No final retail packaging specification is confirmed from the supplied photos. Confirm the unit pack, branded card or box, barcode or label requirement and outer-carton configuration with the quotation.",
  },
  "custom-teddy-bear-plush-keychain": {
    specifications: [
      { label: "Product type", value: "Plush teddy bear keychain and bag charm with outfit and attachment variations shown" },
      { label: "Material", value: "Confirm the outer fabric, filling and hand feel during sampling or quotation" },
      { label: "Hardware", value: "Clip, ring, strap and label configuration are confirmed for the selected design" },
    ],
    customization: [
      "Bear color, face and expression",
      "Seasonal or everyday outfit direction",
      "Embroidery, buyer logo and woven label",
      "Clip, keyring or wrist-strap hardware",
      "Retail card, bag or gift-box packaging",
    ],
    useCases: ["Fashion bag accessories", "Gift and seasonal collections", "Collectible plush programs", "Promotional merchandise"],
    buyerBrief: ["Required quantity", "Preferred bear and outfit design", "Target size", "Hardware choice", "Destination country", "Required packaging", "Requested receiving date"],
    packagingAnswer: "No final retail packaging specification is confirmed from the supplied photos. Confirm the unit pack, branded card or box, barcode or label requirement and outer-carton configuration with the quotation.",
  },
  "sea-salt-blue-coconut-oil-squishy-ball": {
    specifications: [
      { label: "Design shown", value: "Round handmade squishy ball with a sea-salt-blue focus and pastel color references" },
      { label: "Material", value: "Moldable coconut-oil squishy construction stated for this product; confirm exact composition with the quotation" },
      { label: "Hand feel", value: "Confirm the preferred firmness, moldability and recovery behavior before ordering" },
    ],
    customization: [
      "Sea-salt blue and pastel color directions shown",
      "Confirm target size and hand feel",
      "Confirm individual or assortment packing",
      "Confirm order quantity and supply timing",
    ],
    useCases: ["Sensory toy assortments", "Desk stress-relief ranges", "Novelty gift retail", "Color-coordinated sets"],
    buyerBrief: ["Required quantity", "Preferred color mix", "Target size and hand feel", "Destination country", "Required packing", "Requested receiving date"],
    packagingAnswer: "No retail packaging is shown in the supplied product photo. Confirm the individual pack, color ratio, label requirement and outer-carton configuration with the quotation.",
  },
  "halloween-pumpkin-candy-corn-squishy": {
    specifications: [
      { label: "Designs shown", value: "Orange pumpkin and orange-yellow-white candy corn squeeze-toy designs" },
      { label: "Material", value: "Confirm the exact squeeze-toy material and recovery feel with the quotation" },
      { label: "Packing", value: "Unit and assortment packing are confirmed after the required design mix and quantity are reviewed" },
    ],
    customization: [
      "Two seasonal designs shown",
      "Confirm the available pumpkin and candy-corn mix",
      "Confirm individual or assortment packing",
      "Confirm order quantity and supply timing",
    ],
    useCases: ["Halloween retail displays", "Holiday gift assortments", "Novelty stores", "Seasonal stress-relief ranges"],
    buyerBrief: ["Required quantity", "Preferred design ratio", "Destination country", "Required packing", "Requested receiving date"],
    packagingAnswer: "No specific retail pack is shown in the supplied photos. Confirm the individual pack, assortment ratio, display option and outer-carton configuration with the quotation.",
  },
  "monster-munch-squishy-display-box": {
    specifications: [
      { label: "Design shown", value: "Green one-eyed Monster Munch squeeze-toy character" },
      { label: "Display box shown", value: "12 × 12 × 12 cm reference dimensions printed on the supplied image" },
      { label: "Material", value: "Confirm the exact squeeze-toy material and recovery feel with the quotation" },
    ],
    customization: [
      "Monster character and green colorway shown",
      "Clear retail display-box presentation shown",
      "Confirm current item and packing configuration",
      "Confirm order quantity and supply timing",
    ],
    useCases: ["Halloween assortments", "Christmas gift ranges", "Novelty stores", "Stress-relief toy displays"],
    buyerBrief: ["Required quantity", "Destination country", "Required packing", "Barcode or label requirement", "Requested receiving date"],
    packagingAnswer: "The supplied image shows one toy in a clear retail display box marked 12 × 12 × 12 cm. Confirm the final unit pack, printed artwork, outer-carton quantity and dimensions with the quotation.",
  },
  "tpr-slow-rising-dice-squishy-color-box": {
    specifications: [
      { label: "Material", value: "TPR squeeze-toy construction stated for this item" },
      { label: "Product form", value: "Slow-rising dice-shaped squishy shown" },
      { label: "Packing shown", value: "Printed color-box presentation; exact unit and carton packing confirmed with quotation" },
    ],
    customization: [
      "TPR slow-rising dice form shown",
      "Printed color-box presentation shown",
      "Confirm current colors and packing configuration",
      "Confirm order quantity and supply timing",
    ],
    useCases: ["Novelty retail", "Gift shops", "Impulse displays", "Wholesale toy assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred color", "Required packing", "Requested receiving date"],
    packagingAnswer: "The photo shows a printed color-box presentation. Confirm the exact unit pack, display configuration, outer-carton quantity and current availability with the quotation.",
  },
  "ready-stock-highland-cow-tpr-squishy": {
    specifications: [
      { label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" },
      { label: "Material", value: "TPR squeeze-toy construction" },
      { label: "Available colorways", value: "Brown and orange shown; confirm the current color allocation with the stock check" },
      { label: "Packing route", value: "Retail presentation box shown; unit packing and outer-carton details confirmed with live inventory" },
    ],
    customization: [
      "Live stock and colorway check",
      "Available retail-box presentation",
      "Carton quantity and dimensions",
      "Dispatch and shipping coordination",
    ],
    useCases: ["Novelty retail", "Gift shops", "Impulse displays", "Bulk animal-toy assortments"],
    buyerBrief: ["Required quantity", "Preferred color allocation", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "The current retail presentation, unit packing, carton quantity, carton dimensions and dispatch timing are confirmed against live stock before the wholesale order is accepted.",
  },
  "dumpling-squishy-blind-box": {
  "specifications": [
    {
      "label": "Material",
      "value": "PU foam"
    },
    {
      "label": "Minimum order per shape and color",
      "value": "1,000 toys per shape and per color. One dumpling shape in two body colors starts at 2,000 toys, with 1,000 in each color."
    },
    {
      "label": "Custom shape",
      "value": "Buyer-designed dumpling pleats, crescent proportions, dimensions and surface details"
    },
    {
      "label": "Face artwork",
      "value": "Original smiling, winking or buyer-defined expressions; final painted artwork approved on a sample"
    },
    {
      "label": "Feel and scent",
      "value": "Custom hardness or softness, recovery and optional scent, confirmed through physical sampling"
    },
    {
      "label": "Packaging options",
      "value": "Steamer-style presentation packaging, individual blind boxes, branded retail boxes or display cartons, developed and quoted for your project"
    },
    {
      "label": "Images and video",
      "value": "Golden image: AI-edited photo reference. Cream-and-sage image: concept design. Video: reference sample with a different facial design; final production approved by physical sample."
    },
    {
      "label": "Sampling",
      "value": "12–15 days; sample delivery is separate"
    },
    {
      "label": "Bulk production",
      "value": "25–30 days; freight transit is separate"
    }
  ],
  "customization": [
    "Original pleat pattern and dumpling shape from buyer artwork",
    "Different facial expressions, colors and decorative artwork",
    "Size, logo printing and collection variants",
    "Steamer-style presentation packs and branded blind boxes",
    "Assortment ratios, insert cards and retail display artwork"
  ],
  "useCases": [
    "Food-themed collectible and blind-box collections",
    "Restaurant and food-brand promotional merchandise",
    "Gift-shop and novelty toy retail",
    "Private-label PU squishy assortments"
  ],
  "buyerBrief": [
    "Provide your dumpling design, pleat references and target dimensions",
    "Share original face artwork and quantity per shape and color, from 1,000 pieces each",
    "Specify softness, recovery and scent preferences",
    "Choose steamer-style packing, blind boxes or another branded format",
    "Confirm assortment ratios, destination and target delivery schedule"
  ],
  "packagingAnswer": "Steamer-style presentation packaging and individual blind boxes can be developed from your brief. Share the packaging construction, dimensions, branding, number of characters and assortment ratio. Packaging samples, cost and final packing details are approved separately; the supplied images do not show finished packaging."
},  "transparent-gel-cube-squishy": {
  "specifications": [
    {
      "label": "Outer shell",
      "value": "Thermoplastic rubber (TPR)"
    },
    {
      "label": "Filling",
      "value": "Petroleum jelly"
    },
    {
      "label": "Squeeze feel",
      "value": "Dense, maltose-like hand feel. The term sugar squishy describes the feel; it does not mean the filling is sugar or maltose."
    },
    {
      "label": "Glitter style",
      "value": "Rounded translucent cubes with glitter in pink, blue, purple and yellow."
    },
    {
      "label": "Marble style",
      "value": "Rounded cubes with contrasting colored swirl lines."
    },
    {
      "label": "Ocean style",
      "value": "Transparent colored cubes with small fish, whale or octopus figures inside."
    },
    {
      "label": "Mixed-color MOQ",
      "value": "1,000 pieces per style. You may mix colors within a style; separate styles each require 1,000 pieces."
    },
    {
      "label": "Size and packing",
      "value": "Request the cube dimensions, unit weight, pieces per retail pack and carton quantity for your selected style."
    }
  ],
  "customization": [
    "Color assortment within each selected style",
    "Logo placement and packaging artwork for quotation review",
    "Individual packs, retail boxes or display quantities for quotation"
  ],
  "useCases": [
    "Sensory toy and fidget assortments",
    "Toy and gift shop counter displays",
    "Ocean-themed or colorful desk gift collections"
  ],
  "buyerBrief": [
    "Selected style — glitter, marble or ocean — and at least 1,000 pieces for each",
    "Color quantities within each selected style",
    "Required cube size and packing format",
    "Logo or packaging artwork if needed",
    "Delivery country, postcode and requested arrival date"
  ],
  "packagingAnswer": "Tell us how many cubes you want per retail pack or display and the color assortment. We will confirm the protective packing, pack dimensions, carton quantity and cost in the quotation. The assortment photos illustrate styles and colors, rather than a fixed retail pack."
},
  "capybara-squishy-assortment": {
    specifications: [
      { label: "Material route", value: "PU slow-rise or approved squeeze material selected for the required feel and finish" },
      { label: "Assortment format", value: "Original poses, accessories, expressions and buyer-owned artwork directions" },
      { label: "Packaging route", value: "Open-box retail, blind assortment, display carton or gift set" },
    ],
    customization: [
      "Original capybara poses and proportions",
      "Accessories, expressions and seasonal themes",
      "Color series and assortment ratios",
      "Softness, recovery and surface finish",
      "Face printing, logo and hangtag options",
      "Blind packaging, display cartons and gift boxes",
    ],
    useCases: ["Character collectibles", "Seasonal retail drops", "Gift-shop assortments", "Blind-box and impulse programs"],
    buyerBrief: ["Original artwork or mood board", "Number of poses and accessories", "Target size and feel", "Quantity per design", "Packaging, labels and destination market"],
    packagingAnswer: "Open retail boxes, blind assortments and display cartons are available development directions. Final structure depends on the number of poses, assortment ratio and product dimensions.",
  },
  "soft-sticky-squishy-assortment": {
    specifications: [
      { label: "Material route", value: "Soft TPR/TPE-style or approved sticky-touch construction subject to market-specific review" },
      { label: "Surface control", value: "Tackiness, dust protection, print adhesion and storage behavior reviewed at sampling" },
      { label: "Packaging route", value: "Sealed protective bag with optional retail card, box or multipack" },
    ],
    customization: [
      "Original fruit, animal and abstract shapes",
      "Softness, stretch and surface-tack level",
      "Solid, transparent or gradient color effects",
      "Face artwork and compatible print method",
      "Individual dust-control protective packaging",
      "Private-label card, box and multipack presentation",
    ],
    useCases: ["Trend-led sensory collections", "Fruit and animal assortments", "Impulse gifts", "Private-label multipacks"],
    buyerBrief: ["Shape artwork and approximate size", "Required softness and surface feel", "Color and print directions", "Quantity per design", "Protective packaging and destination market"],
    packagingAnswer: "Individual sealed protection is normally reviewed for sticky-touch products to control dust and surface contact. Retail cards, boxes and multipacks can be built around that inner protection.",
  },
  "custom-tpr-popsicle-butter-cube-squishy": {
    specifications: [
      { label: "Material route", value: "TPR or another approved soft-elastic construction selected for the target squeeze and finish" },
      { label: "Assortment format", value: "Popsicle, butter cube, ice-cream and other original food-inspired novelty shapes" },
      { label: "Color route", value: "Solid, transparent, glitter, gradient or marbled effects reviewed with the production sample" },
      { label: "Packaging route", value: "Individual protective bag, retail card, display box or mixed-SKU multipack" },
    ],
    customization: [
      "Original popsicle, cube, ice-cream and novelty-food shape development",
      "Target softness, rebound and surface-finish direction",
      "Transparent, glitter, swirl or gradient color effects",
      "Compatible logo, message card and private-label artwork",
      "Single-SKU or mixed-shape assortment ratios",
      "Protective bag, counter display and retail multipack packaging",
    ],
    useCases: ["Impulse retail", "Colorful sensory assortments", "Party and gift programs", "Private-label fidget-toy collections"],
    buyerBrief: ["Selected shapes and approximate size", "Target softness and finish", "Color effect and logo artwork", "Quantity per shape", "Packaging, destination market and requested timeline"],
    packagingAnswer: "The assortment can be quoted as individual protected pieces, mixed retail packs or display cartons. Confirm the final shape count, color mix and package size with the pre-production sample before bulk production.",
  },
  "bakery-slow-rise-squishy-assortment": {
    specifications: [
      { label: "Material route", value: "PU slow-rise foam or approved recovery construction confirmed with the reference sample" },
      { label: "Assortment format", value: "Bread, pastry, waffle, cake or dessert shapes with buyer-approved colorways" },
      { label: "Packaging route", value: "Individual bag, printed box, bakery-style display or gift multipack" },
    ],
    customization: [
      "Bread, pastry and dessert shape development",
      "Recovery speed, softness and optional scent",
      "Baked color gradients and face artwork",
      "Single-SKU or mixed bakery assortment",
      "Individual bag, printed box or display tray",
      "Brand labels, inserts, barcodes and export cartons",
    ],
    useCases: ["Food-themed gift retail", "Bakery and café merchandise", "Marketplace multipacks", "Seasonal and promotional sets"],
    buyerBrief: ["Selected bakery shapes", "Target size and recovery speed", "Scent and artwork requirements", "Quantity per shape", "Retail packaging and destination market"],
    packagingAnswer: "The product can be planned as individual packaged pieces, mixed bakery multipacks or counter displays. Scent, shape count and packaging minimums should be quoted together.",
  },
  "adult-desk-sensory-squishy": {
    specifications: [
      { label: "Material route", value: "Silicone, TPR-style or another approved construction selected for resistance and finish" },
      { label: "Design direction", value: "Quiet, minimal forms and lifestyle color palettes without medical claims" },
      { label: "Packaging route", value: "Protective pouch, premium gift box or corporate-branded set" },
    ],
    customization: [
      "Minimal pebble, geometric or original desk forms",
      "Squeeze resistance and rebound behavior",
      "Neutral, seasonal or corporate color palettes",
      "Matte, smooth or compatible tactile finish",
      "Logo, message card and corporate branding",
      "Protective pouch, gift box and set packaging",
    ],
    useCases: ["Corporate gifting", "Lifestyle desk accessories", "Adult sensory collections", "Premium promotional sets"],
    buyerBrief: ["Target user and sales channel", "Preferred shape and dimensions", "Resistance or reference feel", "Brand colors and logo placement", "Gift packaging, quantity and destination market"],
    packagingAnswer: "Protective pouches, premium boxes and corporate gift sets can be developed. Claims and wording should remain lifestyle-focused unless the buyer has appropriate substantiation for another use.",
  },
  "custom-eva-geometric-cutout-squeeze-ball": {
    specifications: [
      { label: "Material route", value: "EVA foam construction selected for the target resilience, color and surface finish" },
      { label: "Typical size", value: "Buyer-specified diameter; final size and weight confirmed with the approved sample" },
      { label: "Packaging route", value: "Individual bag, header card, multipack or promotional-gift presentation" },
    ],
    customization: [
      "Buyer-specified ball diameter and colorway assortment",
      "Original rounded-triangle cutout and diagonal-slot pattern direction",
      "Compatible logo panel, message or event printing",
      "Squeeze resilience and surface-finish review",
      "Individual bag, carded pack or multipack packaging",
      "Mixed-color display pack and private-label artwork",
    ],
    useCases: ["School and party favors", "Promotional giveaways", "Colorful sensory-toy assortments", "Retail gift programs"],
    buyerBrief: ["Target diameter and reference feel", "Color count and logo or print artwork", "Quantity per color", "Individual or multipack packaging", "Destination market and requested timeline"],
    packagingAnswer: "Individual bags, header cards and mixed-color displays can be developed. The packaging dimensions and any print area should be confirmed with the selected ball size before bulk quotation.",
  },
  "custom-jumbo-ghost-squishy": {
    specifications: [
      { label: "Material route", value: "PU slow-rise foam or another buyer-approved construction selected with the production sample" },
      { label: "Typical size", value: "Jumbo format; final dimensions, weight and rebound feel are confirmed after artwork and sampling" },
      { label: "Artwork route", value: "Original ghost silhouette, facial artwork, color palette and compatible logo placement" },
      { label: "Packaging route", value: "Individual bag, color box, party-favor set or seasonal retail display carton" },
    ],
    customization: [
      "Original ghost silhouette, arm shape and base profile",
      "Buyer-approved facial artwork, colors and seasonal accent details",
      "Custom size, density and slow-rise recovery target",
      "Logo, message card and private-label packaging",
      "Single color, mixed-color or seasonal assortment planning",
      "Retail carton, gift box and party-favor presentation",
    ],
    useCases: ["Halloween retail campaigns", "Party favors", "Seasonal gift programs", "Branded promotional giveaways"],
    buyerBrief: ["Original artwork direction and target user", "Preferred size and squeeze or recovery feel", "Colorway and logo placement", "Quantity per color or assortment", "Packaging, destination market and requested timeline"],
    packagingAnswer: "Individual bags, themed retail boxes, party-favor sets and display cartons can be planned around the approved jumbo size. Confirm final artwork and carton dimensions with the pre-production sample before bulk quotation.",
  },
  "ready-stock-mango-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Reference size", value: "11.5 × 6 cm" }, { label: "Order route", value: "Bulk wholesale by available color and carton quantity" }],
    customization: ["Live stock check", "Available colors", "Carton quantity", "Dispatch and shipping coordination"],
    useCases: ["Novelty retail", "Gift shops", "Party packs", "Bulk wholesale assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "Current individual packing and outer-carton details are confirmed with the live stock check. Request a quantity-based quotation before payment.",
  },
  "ready-stock-giant-peach-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Reference size", value: "17 × 15 cm" }, { label: "Order route", value: "Bulk wholesale by available stock and carton quantity" }],
    customization: ["Live stock check", "Available colors", "Carton quantity", "Dispatch and shipping coordination"],
    useCases: ["Novelty retail", "Seasonal displays", "Gift shops", "Bulk wholesale assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "The live stock check confirms available pieces, inner packing and carton details before the wholesale order is accepted.",
  },
  "ready-stock-cheese-cube-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Reference size", value: "12 × 12 × 12 cm" }, { label: "Packing route", value: "Retail presentation box with wholesale carton packing" }],
    customization: ["Live stock check", "Available retail presentation", "Carton quantity", "Dispatch and shipping coordination"],
    useCases: ["Countertop retail", "Novelty gift packs", "Impulse displays", "Bulk wholesale assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "This item is supplied in its available retail presentation. Ask for current carton quantity, carton dimensions and dispatch timing.",
  },
  "ready-stock-giant-strawberry-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Reference size", value: "16 × 13 cm" }, { label: "Order route", value: "Bulk wholesale by available stock and carton quantity" }],
    customization: ["Live stock check", "Available colors", "Carton quantity", "Dispatch and shipping coordination"],
    useCases: ["Novelty retail", "Party gifts", "Gift shops", "Bulk wholesale assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "Available stock, carton packing and dispatch options are confirmed with the quantity inquiry.",
  },
  "ready-stock-giant-banana-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Reference size", value: "35 × 7.5 cm" }, { label: "Order route", value: "Bulk wholesale by available stock and carton quantity" }],
    customization: ["Live stock check", "Carton quantity", "Individual packing availability", "Dispatch and shipping coordination"],
    useCases: ["Display-focused retail", "Party prizes", "Novelty gift shops", "Bulk wholesale assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "Because this is an oversized item, current carton quantity and shipping options should be confirmed with the live stock quotation.",
  },
  "ready-stock-dragon-fruit-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Reference size", value: "18.2 × 12 cm" }, { label: "Order route", value: "Bulk wholesale by available stock and carton quantity" }],
    customization: ["Live stock check", "Available colors", "Carton quantity", "Dispatch and shipping coordination"],
    useCases: ["Colorful novelty retail", "Gift assortments", "Party packs", "Bulk wholesale assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "Request a live stock confirmation for available quantity, carton packing and dispatch timing before ordering.",
  },
  "ready-stock-halloween-butter-bar-squishy": {
    specifications: [{ label: "Availability", value: "Ready stock; live quantity confirmed before order acceptance" }, { label: "Season", value: "Halloween retail and party-favor assortment" }, { label: "Order route", value: "Bulk wholesale by available stock and carton quantity" }],
    customization: ["Live stock check", "Available unit-packing review", "Carton quantity", "Dispatch and shipping coordination"],
    useCases: ["Halloween retail", "Party favors", "Seasonal gift shops", "Bulk novelty assortments"],
    buyerBrief: ["Required quantity", "Destination country", "Preferred delivery method", "Required receiving date"],
    packagingAnswer: "The available unit packing and outer-carton details are confirmed with the live stock check. Request a quantity-based quotation before payment.",
  },
};

export type ProductInquiryFormData = {
  company: string;
  email: string;
  projectType: string;
  quantity: string;
  market: string;
  timeline: string;
  packaging: string;
  referenceUrl: string;
  requirements: string;
};

export function getHeroProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductGallery(product: Product): ProductGalleryItem[] {
  if (product.gallery?.length) return product.gallery;
  if (product.madeToOrderConcept) return [{ id: "made-to-order-concept", src: product.images.hero, label: product.alt }];
  if (product.slug === "christmas-mystery-dumpling-squishy-advent-calendar") {
    return [
      { id: "hero", src: product.images.hero, label: "Assortment photograph" },
      { id: "packaging", src: product.images.packaging!, label: "Packaging reference" },
      { id: "detail", src: product.images.detail!, label: "Calendar opening reference" },
    ];
  }
  const gallery: ProductGalleryItem[] = [
    { id: "hero", src: product.images.hero, label: "Product view" },
  ];

  if (FULL_GALLERY_SLUGS.has(product.slug)) {
    if (product.images.detail) {
      gallery.push({
        id: "detail",
        src: product.images.detail,
        label: "Close-up detail",
      });
    }
    if (product.images.packaging) {
      gallery.push({
        id: "packaging",
        src: product.images.packaging,
        label: "Retail packaging",
      });
    }
    if (product.images.oemCase) {
      gallery.push({
        id: "oemCase",
        src: product.images.oemCase,
        label: "OEM customization reference",
      });
    }
  }

  return gallery;
}

export function getCustomizationOptions(product: Product): string[] {
  const options: Record<ProductFilterGroup, string[]> = {
    squishy: [
      "Custom 3D shape from buyer artwork",
      "Fruit, animal, mascot or character forms",
      "Dimensions & slow-rise softness",
      "Color & glitter fill",
      "Face artwork & pad print",
      "Scent option",
      "Hangtag & barcode label",
      "Retail box / PDQ packaging",
    ],
    plush: [
      "Character & expression design",
      "Fabric color & texture",
      "Embroidery & labeling",
      "Size family (S / M / L)",
      "Gift box & hangtag branding",
      "Display tray / inner pack",
    ],
    "bag-charms": [
      "Flower / charm style",
      "Colorway series",
      "Keyring & chain hardware",
      "Logo tag & card backing",
      "Blister / retail card packaging",
      "Assortment mix",
    ],
    "diy-crafts": [
      "Character, motif or landscape artwork",
      "Material and color palette",
      "Beginner or advanced difficulty",
      "Tools and accessory configuration",
      "Multilingual instruction card",
      "Private-label retail packaging",
    ],
    "emotional-gifts": [
      "Character & mood expression",
      "Material & color",
      "Packaging & gift box",
      "Message card / branding",
      "Size & accessory options",
      "Promotional labeling",
    ],
    oem: [
      "Product mix (squishy + plush + accessory)",
      "Private label branding",
      "Retail gift set layout",
      "Inner pack & display design",
      "Market-specific labeling",
      "Full turnkey packaging",
    ],
  };

  if (product.customMaterial === "TPR") return ["Existing TPR mold selection", "Logo printing", "Custom colors", "Custom hand feel", "Custom packaging"];
  const customization = productBuyingProfiles[product.slug]?.customization ?? options[product.filterGroup];
  if (product.madeToOrderConcept) return customization;
  return product.customMaterial === "PU" ? [...customization, "Custom hardness or softness", "Custom scent"] : customization;
}

export type ProductSpecification = {
  label: string;
  value: string;
};

export function getProductSpecifications(product: Product): ProductSpecification[] {
  const profile = productBuyingProfiles[product.slug];
  const isReadyStock = product.availability === "ready-stock";

  const orderMinimum = `From ${product.minimumOrderQuantity.toLocaleString("en-US")} pieces${product.customMaterial ? " per shape and per color" : ""}`;

  if (product.detailsOnRequest) {
    return [
      { label: "Product", value: product.name },
      ...(profile?.specifications ?? []),
      { label: "Order quantity", value: orderMinimum },
      { label: "Supply timing", value: product.madeToOrderConcept
        ? "We review the artwork and tooling before quoting the sample, production and freight schedule."
        : "Confirmed after availability, packing and destination review" },
    ];
  }

  if (isReadyStock) {
    return [
      { label: "Product", value: product.name },
      ...(profile?.specifications ?? []),
      {
        label: "MOQ",
        value: orderMinimum,
      },
      {
        label: "Wholesale supply",
        value: "Ready-stock item supplied according to live inventory and carton availability",
      },
      {
        label: "Stock confirmation",
        value: "Current quantity, packing and dispatch schedule are confirmed with each inquiry",
      },
    ];
  }
  const groupDetails: Record<ProductFilterGroup, ProductSpecification[]> = {
    squishy: [
      { label: "Product type", value: "Soft squeeze / sensory toy" },
      { label: "Customization", value: "Shape, size, color, print and packaging" },
      { label: "Typical buyers", value: "Retailers, distributors, brands and online sellers" },
    ],
    plush: [
      { label: "Product type", value: "Custom plush collectible" },
      { label: "Customization", value: "Character, fabric, embroidery, size and packaging" },
      { label: "Typical buyers", value: "Gift brands, retailers and collectible programs" },
    ],
    "bag-charms": [
      { label: "Product type", value: "Plush bag charm / keychain" },
      { label: "Customization", value: "Shape, fabric, hardware, label and retail card" },
      { label: "Typical buyers", value: "Accessory brands, gift shops and online sellers" },
    ],
    "diy-crafts": [
      { label: "Product type", value: "DIY needle felting, crochet or embroidery kit" },
      { label: "Customization", value: "Design, materials, tools, instructions and packaging" },
      { label: "Typical buyers", value: "Craft retailers, gift brands, workshops and online sellers" },
    ],
    "emotional-gifts": [
      { label: "Product type", value: "Character and emotional-value gift" },
      { label: "Customization", value: "Expression, color, accessory, message and packaging" },
      { label: "Typical buyers", value: "Gift retailers, lifestyle brands and distributors" },
    ],
    oem: [
      { label: "Product type", value: "Turnkey private-label gift set" },
      { label: "Customization", value: "Product mix, branding, inserts and packaging" },
      { label: "Typical buyers", value: "Brand owners, retailers and promotional buyers" },
    ],
  };

  return [
    { label: "Product", value: product.name },
    ...(profile?.specifications ?? []),
    ...groupDetails[product.filterGroup],
    { label: "MOQ", value: orderMinimum },
    { label: "Sampling", value: "Schedule confirmed for the material, design and sample scope; bulk timing quoted separately" },
  ];
}

export function getProductUseCases(product: Product): string[] {
  const useCases: Record<ProductFilterGroup, string[]> = {
    squishy: ["Impulse retail", "Sensory assortments", "Blind bags", "Party and promotional packs"],
    plush: ["Collectible series", "Gift retail", "Desk companions", "Mascot programs"],
    "bag-charms": ["Fashion accessories", "Gift-with-purchase", "Collectible drops", "Bag and key accessories"],
    "diy-crafts": ["Creative gifting", "Craft retail", "Beginner workshops", "Mindful hobby collections"],
    "emotional-gifts": ["Lifestyle gifting", "Seasonal campaigns", "Desk décor", "Promotional programs"],
    oem: ["Private-label launches", "Retail gift sets", "Marketplace bundles", "Promotional campaigns"],
  };
  return productBuyingProfiles[product.slug]?.useCases ?? useCases[product.filterGroup];
}

export function getProductBuyerBrief(product: Product): string[] {
  return productBuyingProfiles[product.slug]?.buyerBrief ?? [
    "Product drawing or reference image",
    "Target dimensions and quantity",
    "Color, artwork and logo requirements",
    "Packaging format",
    "Destination market and requested timing",
  ];
}

const promotionalStressToySlugs = [
  "custom-forklift-stress-ball",
  "custom-concrete-mixer-truck-stress-ball",
  "custom-fire-truck-stress-ball",
  "custom-tire-stress-ball",
  "custom-container-ship-stress-ball",
  "custom-coffee-cup-stress-ball",
  "custom-passenger-jet-stress-ball",
  "custom-excavator-stress-ball",
  "custom-pill-bottle-stress-ball",
  "custom-shipping-container-stress-ball",
  "custom-delivery-truck-stress-ball",
  "custom-hard-hat-stress-ball",
  "custom-piggy-bank-stress-ball",
  "custom-bull-mascot-stress-toy",
  "custom-tooth-shaped-pu-stress-balls",
  "custom-football-player-slow-rising-squishy",
  "premium-custom-pu-character-figure",
  "house-squishy",
  "custom-shaped-foam-squishy-stress-balls",
];

export function getProductCategoryLandingPath(filterGroup: ProductFilterGroup, slug?: string): string {
  if (slug && Object.hasOwn(souvenirBuyingProfiles, slug)) return souvenirPath;
  if (slug === "custom-pu-ice-skate-squishy") return "/custom-pu-squishy-manufacturer";
  if (slug === "custom-crunchy-butter-squishy") return "/tpr-squishy-toy-manufacturer";
  if (slug && promotionalStressToySlugs.includes(slug)) return "/custom-stress-ball-manufacturer";
  if (filterGroup === "squishy") return "/wholesale-squishy-toys";
  if (filterGroup === "bag-charms") return "/custom-plush-bag-charms";
  return "/products";
}

export function getProductFAQs(product: Product) {
  const customFAQs: Record<string, { question: string; answer: string }[]> = {
    "custom-animal-mascot-squishy": [
      { question: "Can you turn our animal logo into a custom stress ball?", answer: "Yes. Send a drawing you own or have permission to use. Include the ears and tail in the overall height and depth. If you have only a front view, tell us how the mascot should stand or sit so we can review the side profile with you." },
      { question: "Will the sponsor name fit on the shirt?", answer: "We can check the logo at actual size between the paws. If the letters are too small, keep the symbol on the chest and move the sponsor name to a printed sleeve. Approve the placement on a physical sample." },
    ],
    "custom-shaped-foam-squishy-stress-balls": [
      { question: "Can a stress ball match the shape of our product?", answer: "Send front and side photos with the desired finished length, width and height. We can review which features to mold into the PU foam and which details to print. A raised handle, for example, may need a thicker base to recover after squeezing." },
      { question: "Do two logos require two molds?", answer: "A change to a printed logo may use the same mold if the dimensions and shape stay the same. A change to raised lettering or the outline can require new tooling. Send both versions and the quantity for each for a cost comparison." },
    ],
    "custom-pu-ice-skate-squishy": [
      { question: "Can we add our rink logo to the ice skating toy?", answer: "Yes. Mark the logo on the outside of the boot, clear of the molded laces. Tell us which side faces shoppers and send the finished height, including the base. We can check the logo on a decorated sample." },
      { question: "Is the order quantity counted in pairs?", answer: "The unit is one foam skate. For a two-piece gift set, specify whether both boots are identical or need mirrored shapes. Separate left and right shapes each start at 1,000 pieces per color. We quote the set packaging separately." },
    ],
    "custom-football-player-slow-rising-squishy": [
      { question: "Is this a football-shaped toy or a player figure?", answer: "This design is an American football player holding a ball. For a ball alone, send a reference showing the round or oval shape you want and the logo position. We can review a sports ball mold separately." },
      { question: "How many pieces do we need for home and away jerseys?", answer: "For the same player in two uniform colors, plan for 1,000 pieces of each color, or 2,000 total. If you only need 1,000 toys, ask about one uniform and two different event cards. Card quantities need separate confirmation." },
    ],
    "custom-crunchy-butter-squishy": [
      { question: "What makes this butter squishy crunchy?", answer: "The blocks inside the TPR shell move against each other when squeezed. Listen to the video as a reference, then compare the finished sample with your preferred sound and squeeze resistance." },
      { question: "Can we print our own butter label on the bar?", answer: "Yes. Send your authorized artwork, preferred body color and quantity. We check the print area on the existing bar mold. Confirm the printed details after squeezing and compare the actual packed weight separately from the label artwork." },
    ],
    "custom-color-changing-pu-squishy": [
      { question: "Will the squishy change color every time someone squeezes it?", answer: "Hand warmth triggers a heat-sensitive finish. Squeezing alone may have little effect if the toy and hand are at similar temperatures. Tell us where the toy will be used so we can check the response under those conditions." },
      { question: "Can my logo stay the same color?", answer: "Mark the areas that should stay fixed on your artwork. We can review a separate print area for the logo and check its contrast against both colors on a decorated sample." },
      { question: "How do I compare a sunlight effect with a glow-in-the-dark finish?", answer: "Check the sunlight sample indoors and then outside in daylight. For an afterglow sample, expose it to light first and view it in darkness. We confirm the return time or glow duration for the selected coating during sampling." },
    ],
    "custom-forklift-stress-ball": [
      { question: "Can the forks on a foam forklift move up and down?", answer: "The forks and mast stay fixed on this one-piece PU foam design. Send a photo of the lift height you prefer so we can check how the forks would connect to the body." },
      { question: "How can we tell our electric forklift from a propane model in miniature?", answer: "Show the back of each truck. The counterweight outline or the rounded shape of a rear tank can distinguish the two. Ask for a rear view of the proposed design before approving the shape." },
    ],
    "custom-concrete-mixer-truck-stress-ball": [
      { question: "Does the cement mixer drum rotate?", answer: "The drum is molded into the foam truck and stays fixed. Choose the part of the drum artwork you want facing visitors when the mixer sits on a desk." },
      { question: "Can several ready-mix plants share one truck design?", answer: "Use the same fleet artwork on the truck and put each plant’s dispatch number on a separate card. List the card quantities by plant so we can quote the printing and packing for each location." },
    ],
    "custom-fire-truck-stress-ball": [
      { question: "Can the ladder extend on the fire engine stress ball?", answer: "The ladder forms part of the solid foam roof. Ask for a top view of the design to check how the rungs and rails will look at the proposed size." },
      { question: "Will our fire department badge fit on the cab door?", answer: "Send an approved badge file and the proposed door width. Review a proof at actual size. If the lettering around the badge is too small to read, use the central symbol on the door and the full crest on the card." },
    ],
    "custom-tire-stress-ball": [
      { question: "Can the tire stress ball show our own tread pattern?", answer: "Send a photo taken squarely across the tread and mark one full repeat. Choose the grooves that make the pattern recognizable so the designer can simplify the finer cuts for a foam sample." },
      { question: "Can a tire brand and a local dealer share one giveaway?", answer: "Request a different print on each circular face. Supply both approved logos and identify which one should face the customer in the display. Ask for the extra printing cost when comparing quotes." },
    ],
    "custom-container-ship-stress-ball": [
      { question: "Are the cargo containers removable from the ship?", answer: "The stacks and hull form one PU foam piece. You can mark individual stacks in different colors on a deck sketch to show how you want the cargo arranged." },
      { question: "How can we put a long list of ports on a container ship giveaway?", answer: "Use the hull for a short service name and put the port rotation on a folded route map. If the service changes, you can update the map while keeping the same ship artwork." },
    ],
    "custom-coffee-cup-stress-ball": [
      { question: "Can you use our existing coffee sleeve artwork?", answer: "Send the flat artwork and a photo of it wrapped around your cup. We can mark the part that faces forward on the foam version and show where the outer letters would curve away." },
      { question: "Does the lid come off the coffee cup stress ball?", answer: "No. The lid is part of the solid foam cup. The toy cannot hold a drink." },
    ],
    "custom-passenger-jet-stress-ball": [
      { question: "Can we use one passenger jet design for several new routes?", answer: "Keep the livery the same and print each city pair on a separate card. Send the card quantities by destination so we can check print minimums and quote packing by route." },
      { question: "Will a detailed airline crest fit on the tail?", answer: "Send the full crest and a simplified version with the proposed tail height. Ask for both at actual print size. If the lettering disappears, put the symbol on the tail and the airline name along the fuselage." },
    ],
    "custom-excavator-stress-ball": [
      { question: "Does the excavator bucket move?", answer: "The bucket stays in a fixed position. Send a side photo with the boom at your preferred angle so we can review the silhouette and its support before tooling." },
      { question: "Can we show both the equipment brand and our dealership logo?", answer: "Provide approved artwork for both marks and indicate which one should be most prominent. Ask for a side and rear layout so you can compare each logo at its proposed size." },
    ],
    "custom-pill-bottle-stress-ball": [
      { question: "Can the pill bottle stress ball hold tablets?", answer: "No. This design is a solid PU foam promotional toy. It has a fixed cap and no opening." },
      { question: "Can a long pharmacy name fit on the curved band?", answer: "Send the name in one line and a stacked version. We can compare both on the front at the size you want. If the edges wrap out of view, use a short store mark and print the full name on the insert." },
    ],
    "custom-shipping-container-stress-ball": [
      { question: "Can you model a short and a long freight container?", answer: "Send the finished toy length you want for each version. Different proportions count as separate shapes, so one color of each starts at 1,000 short and 1,000 long containers. Ask for a tooling estimate for each." },
      { question: "Can a shipping line and a freight forwarder share the same container?", answer: "Request a separate logo on each long side. Send both approved files and identify the side that should face out in the box. Ask for a two-sided print quote and a sample showing both views." },
    ],
    "custom-delivery-truck-stress-ball": [
      { question: "Can you turn a photo of our delivery truck into a stress ball?", answer: "Send a side view and a front view that you have permission to use. Mark the cab profile, fleet stripe and other details that make the truck recognizable so we can plan which to mold and which to print." },
      { question: "How do we quote a logo on both sides of the truck?", answer: "Provide one layout for each side and specify the print colors. Ask for one-sided and two-sided printing at the same quantity so you can compare the decoration cost." },
    ],
    "custom-hard-hat-stress-ball": [
      { question: "Will our entire construction company name fit above the brim?", answer: "It depends on the width of the front panel and the smallest letter in the artwork. Send your logo and target helmet width for a print layout. Test readability on the curved sample." },
      { question: "Can we split the order into two helmet colors?", answer: "Each color requires its own minimum. For two colors of the same hard hat, plan for at least 1,000 pieces in each color, or 2,000 total." },
    ],
    "custom-piggy-bank-stress-ball": [
      { question: "Does the piggy bank stress ball take coins?", answer: "No. The slot in this AI concept is a painted dash. This custom PU foam pig is a squeeze toy for savings promotions." },
      { question: "Can the pig carry different branch names?", answer: "Send the longest branch name and a quantity breakdown for each version. We can check the usable side area and quote separate prints after reviewing the artwork." },
    ],
    "custom-food-squishy-fidget-toys": [
      {
        "question": "Can I split 1,000 toys between the burger, fries and soda?",
        "answer": "Each shape in each colorway starts at 1,000 pieces. For a first order of 1,000 toys, choose one design in one colorway. To include all three, plan for at least 3,000 toys."
      },
      {
        "question": "Can I sell the fast food squishies separately and as sets?",
        "answer": "Yes. For example, 1,000 of each design gives you enough for 800 three-piece sets and 200 individual packs of each design. Specify both quantities so we can quote the two packing formats separately."
      },
      {
        "question": "How do I order the collection in blind bags?",
        "answer": "Specify how many toys go in each bag and how often each design should appear in a display. For a guaranteed burger, fries and soda in every pack, request a fixed three-piece set. Review the packed sample before approving the artwork and mix."
      }
    ],
    "house-squishy": [
      {
        "question": "Can you put our company logo on a house squishy?",
        "answer": "Yes. The white LINHAO print on the teal roof is a placement mockup. Send your artwork for a layout that leaves room around the chimney and roof edges. We’ll confirm the printable area for your chosen size."
      },
      {
        "question": "Which house shape works best for a real estate giveaway?",
        "answer": "For a long brokerage name, choose the wide charcoal roof. For a simple symbol or short agency name, the compact teal roof works well. If you need a phone number and address too, put them on a card so the logo stays easy to read."
      },
      {
        "question": "What is the minimum order for custom house stress balls?",
        "answer": "Orders start at 1,000 pieces per shape and color. If several branches share a logo, give us the overall quantity and the delivery split. For different branch names, list the quantity per print so we can confirm setup costs."
      },
      {
        "question": "What should we check on a slow-rising foam sample?",
        "answer": "Squeeze the roof, release it and watch how the ridge and corners recover. Check that the logo is legible from the front when the house sits on a desk. For a boxed gift, measure the full height to the top of the chimney."
      }
    ],
    "stretchable-animal-toys": [
      {
        "question": "Can I order 1,000 stretchy cats in four colors?",
        "answer": "Yes. The minimum is 1,000 pieces per style. For an even assortment, request 250 white, 250 charcoal, 250 gray and 250 orange cats. You can also specify a different color split."
      },
      {
        "question": "What is inside each stretchable cat?",
        "answer": "Sand fills the flexible TPR shell. The filling shifts when you squeeze the body, so you can knead the cat and change its shape."
      },
      {
        "question": "How should I size a counter display for the cats?",
        "answer": "Measure the resting body length and the height to the tip of the curled tail on your sample. Send the usable width and depth of the tray and the number of cats you want to display."
      }
    ],
    "stretchy-sea-animals": [
      {
        "question": "Can I order the stretchy shark on its own?",
        "answer": "Yes. Start with 1,000 sharks and tell us your preferred colors. The dolphin, squid and turtle are separate styles, each with its own 1,000-piece minimum."
      },
      {
        "question": "Can I combine sharks and dolphins to reach 1,000 pieces?",
        "answer": "The mixed-color option applies within one style. An order of both sharks and dolphins starts at 1,000 of each, or 2,000 pieces in total."
      },
      {
        "question": "What are the stretchy sea animals filled with?",
        "answer": "The shark, dolphin, squid and turtle all have a flexible TPR outer shell and a sand filling."
      },
      {
        "question": "What do I need for a wholesale sea animal quote?",
        "answer": "List quantities and colors for each animal. Include your packing preference and delivery postcode. For a shared display, ask for the packed dimensions of the tallest fin and widest shell."
      }
    ],
    "stretchy-noodle-fidget-toys": [
      {
        "question": "Is each fidget toy one long string or a bundle?",
        "answer": "Each piece is a bundle of thin, wavy TPR strands. The image shows six color options. The number of bundles in a retail pack depends on your order."
      },
      {
        "question": "Can I mix colors in the minimum order?",
        "answer": "Yes. For example, 400 blue, 300 pink and 300 purple bundles meet the minimum of 1,000 pieces for the same style."
      },
      {
        "question": "What dimensions should I check before choosing packaging?",
        "answer": "Ask for the length of a relaxed bundle, its width at the gathered end and the thickness of the strands. Check how the wavy ends sit in your proposed pack before approving the layout."
      }
    ],
    "transparent-gel-cube-squishy": [
  {
    "question": "What does sugar squishy mean for these ice cubes?",
    "answer": "It describes their dense, maltose-like squeeze feel. These cubes have a TPR outer shell and petroleum jelly filling, not a sugar or maltose filling. They are non-edible squeeze toys."
  },
  {
    "question": "Can I mix colors in a 1,000-piece order?",
    "answer": "Yes. You can mix colors within one style from 1,000 pieces. For example, 600 pink and 400 blue glitter cubes meet the glitter style minimum. Each additional style has its own 1,000-piece minimum."
  },
  {
    "question": "Can I split 1,000 pieces across glitter, marble and ocean styles?",
    "answer": "Each style requires 1,000 pieces. If you order all three styles, the combined minimum is 3,000 pieces. You may choose a color mix within each style."
  },
  {
    "question": "How do the three ice cube squishy styles differ?",
    "answer": "The glitter style has a sparkling translucent finish. The marble style has contrasting swirl lines. The ocean style has small sea-animal figures inside clear colored cubes. Ask for the dimensions and a sample of the style you select to compare the feel."
  },
  {
    "question": "Can I request custom logo or retail packaging?",
    "answer": "Send your logo artwork, proposed placement and packaging brief for review. Include the quantity of each style and color, plus the number of cubes per retail pack or counter display. Decoration and packing options will be confirmed in the quote."
  },
  {
    "question": "How do I get pricing and a delivery schedule?",
    "answer": "Send the style, color quantities, packing preference, destination postcode and requested arrival date. Ask for unit price, any sample or setup charges, packing cost and freight to be listed separately. The schedule is confirmed with the order specification."
  }
],
    "apple-squishy": [
      {
        "question": "Can I mix red and green apple squishies in a 1,000-piece order?",
        "answer": "Yes. The minimum is 1,000 pieces in total across both colors. For example, you can request 600 red apples and 400 green apples in one order."
      },
      {
        "question": "What is inside the apple squishy?",
        "answer": "Each apple has a TPR outer shell filled with petroleum jelly. It is a squeeze toy and is not edible."
      },
      {
        "question": "How do the red and green apples differ?",
        "answer": "The red apple has a clear leaf and stem. The green apple has a short clear stem. When planning a retail display, allow space above the red apple for its leaf."
      },
      {
        "question": "How do I request a wholesale quote for the apple squishies?",
        "answer": "Send the quantity of each color, your packing preference and destination postcode. For branded packaging, include your artwork and the number of toys per pack."
      }
    ],
    "custom-bull-mascot-stress-toy": [
      {
        question: "What is this bull mascot stress toy made from?",
        answer: "The product uses polyurethane (PU) foam. Review the softness, squeeze response and surface finish on a physical sample. The image does not establish a fixed recovery time."
      },
      {
        question: "Can the bull mascot carry our own company logo and character artwork?",
        answer: "Yes. Send your original or authorized mascot artwork, logo file, colors and the proposed decoration positions. We review the layout and character details for sampling; your order uses the artwork you approve. The LINHAO branding shown is a presentation mockup."
      },
      {
        question: "Can I customize a QR code on a mascot stress toy?",
        answer: "Send your chosen destination URL and the preferred code position for a QR printing review. Review print size, contrast and clear space around the code, especially where the foam surface curves. Check that the decorated physical sample opens the intended page when scanned with different phones under normal lighting before approving QR printing for production. A digital layout alone does not establish printed scan performance."
      },
      {
        question: "What is the minimum order for this custom bull stress toy?",
        answer: "MOQ is 1,000 pieces. Send the total quantity and requested design, color and packaging allocation so the quotation can confirm the order configuration."
      },
      {
        question: "Does the product image show a finished customer order?",
        answer: "No. The image is an AI-generated concept of a seated blue bull. It illustrates company logo placement for review. Confirm the final appearance and decoration on the physical sample; any requested QR printing needs its own artwork and sample scan review."
      },
      {
        question: "How long do sampling and production take?",
        answer: "The schedule is confirmed after the mascot artwork, decoration method, quantity and packing are reviewed. Include your required arrival date and destination so the quotation can separate sample approval, production and freight transit."
      },
      {
        question: "What should I send for a custom mascot and QR code quotation?",
        answer: "Send the character reference, target dimensions, quantity, logo artwork, exact QR destination URL, decoration positions, packing requirements and delivery postcode. Request sample or setup charges, unit pricing, packaging and freight as separate quotation items."
      }
    ],
    "custom-twisted-marshmallow-squishy": [
      {
        "question": "What is this marshmallow squishy made from?",
        "answer": "It is a slow-rising polyurethane (PU) foam squeeze toy in a twisted marshmallow shape. The candy-style appearance is decorative; this is a non-edible toy."
      },
      {
        "question": "What is the minimum order quantity for the twisted marshmallow squishy?",
        "answer": "MOQ is 1,000 pieces. Send the total quantity and your preferred color arrangement so the quotation can confirm the design allocation and packing configuration."
      },
      {
        "question": "Can I request different pastel colors or a design from my artwork?",
        "answer": "Yes, send your artwork or marked reference with the preferred color palette and placement. We review the twisting pattern, silhouette and target dimensions for quotation and sample development. Approve the final appearance on the sample."
      },
      {
        "question": "How do I approve the slow-rising feel?",
        "answer": "Describe the softness and recovery response you want or provide a physical reference. Compare the finished sample after squeezing and releasing it, and agree a measurement method if recovery timing matters for your order."
      },
      {
        "question": "How is the marshmallow squishy packed for wholesale orders?",
        "answer": "Individual bags or retail-box requirements can be reviewed with the quotation. Specify the number of toys per pack, artwork and destination market. Confirm packing costs, final pieces per pack and shipping-carton quantity before ordering."
      },
      {
        "question": "What are the sampling and production lead times?",
        "answer": "The schedule is confirmed after the artwork, dimensions, quantity and packing requirements are reviewed. Provide the required arrival date and delivery postcode so sample approval, production and freight transit can be planned separately."
      },
      {
        "question": "What information is needed for a marshmallow squishy wholesale quote?",
        "answer": "Send the selected twist reference or artwork, target dimensions, quantity, color layout, packing requirements, destination postcode and required arrival date. Ask for the unit price, sample or development charges, packing and freight as separate items."
      }
    ],
    "custom-tpr-kitten-squishy-multipack": [
      {
        "question": "What material is the Teenie Cool Kittens Multipack made from?",
        "answer": "The kitten squeeze toys are TPR (thermoplastic rubber). Confirm the exact inner construction, dimensions, weight and squeeze response on the selected sample; no filling formula or measured recovery time is specified for this listing."
      },
      {
        "question": "Can I add my own logo to the kitten squishy multipack?",
        "answer": "Yes, logo customization is supported. Send your logo file, print colors, desired size and proposed position on the toy or carton. We review the available decoration area and confirm the logo result and packing artwork on a sample before production."
      },
      {
        "question": "What is the minimum order quantity for this TPR cat squishy?",
        "answer": "MOQ is 1,000 pieces for this product. The reference shows a four-cat multipack; confirm the allocation of individual toys and the number of complete packs in the quotation."
      },
      {
        "question": "Does the kitten multipack contain four colors?",
        "answer": "The supplied packaging reference shows pink, purple, green and orange cats in one four-window box. Tell us the assortment you need. Confirm the available selection, pieces per pack and final color allocation with the order quotation and sample."
      },
      {
        "question": "Can I order the pictured kitten style with branded packaging?",
        "answer": "The listing follows the existing kitten style with logo customization. Send the reference and your proposed carton artwork for review. The main image is an AI-edited packaging reference; approve the final toy shape, printed graphics, packing configuration and finish on a physical sample."
      },
      {
        "question": "How long do sampling and bulk production take?",
        "answer": "Sampling and production timing are confirmed after the logo layout, selected assortment, quantity and packing are reviewed. Include the destination and required arrival date so the quotation can separate sample approval, production and freight transit."
      },
      {
        "question": "What should I send for a wholesale cat squishy quotation?",
        "answer": "Send the selected kitten reference, total piece quantity, requested number of multipacks, logo artwork and position, packing requirements, destination postcode and arrival date. Request unit pricing, decoration or sample charges, packing and freight as separate quotation items."
      }
    ],
    "custom-tooth-shaped-pu-stress-balls": [
      {
        "question": "Can a tooth shaped PU stress ball carry my dental clinic logo?",
        "answer": "Yes. Send your logo file, print colors and the desired artwork size and position. We review a readable area on the molar side, front or back, then check the decoration on a sample. The clinic printing shown in the reference is a placement example; your order uses your approved artwork."
      },
      {
        "question": "Can I customize the molar shape or create a smiling tooth squishy?",
        "answer": "Send front and side artwork with the target height, width and depth. We can review crown grooves, tooth proportions and original character details for a PU foam sample. The smiling image is an AI-generated design concept and requires design development and physical sample approval."
      },
      {
        "question": "How do I choose the foam feel for a dental stress ball?",
        "answer": "Tell us the hardness or softness and squeeze-and-release response you want, or provide a reference sample. Confirm the feel, recovery and surface finish on the physical PU sample. The appearance photos do not establish a measured recovery time."
      },
      {
        "question": "Can I quote plain and logo-printed tooth stress balls together?",
        "answer": "Yes. List the quantity for each version and the artwork required for the printed version. MOQ is 1,000 pieces per shape and per color; confirm how the plain and printed quantities are allocated in the quotation. Request separate unit prices and confirm any setup or packaging costs."
      },
      {
        "question": "What do I need for a wholesale tooth stress ball quotation?",
        "answer": "Send the selected tooth design, dimensions, quantity per color, logo artwork, packaging preference, delivery postcode and required arrival date. Ask for tooling or sample charges, unit pricing, packing and freight as separate items so you can compare quantities on the same basis."
      }
    ],
    "custom-mushroom-pu-squishy-toys": [
      {
        "question": "Can I customize the mushroom cap shape, colors and face?",
        "answer": "Yes. Send front and side artwork with the target height, cap width and depth. We review cap-to-stem proportions, molded details, color areas and face artwork for a slow-rising PU foam sample. Select the final appearance and feel before approving production."
      },
      {
        "question": "Can a mushroom stress ball carry my company logo?",
        "answer": "Mark your preferred logo position and size on the cap, back or stem. We review a readable area around the curved surface, cap pattern and face artwork, then confirm the decoration method. Check small lettering at actual size on the sample."
      },
      {
        "question": "Can I order the mushroom color collection as a mixed assortment?",
        "answer": "The multicolor image is a style reference. MOQ is 1,000 pieces per shape and per color. Send the styles and quantity split you want, then ask us to quote any mixed display packing separately. The illustrated concept is AI-generated and needs development and sample approval."
      },
      {
        "question": "How slowly does the PU mushroom squishy recover after squeezing?",
        "answer": "The product is developed for slow-rise recovery, but the pictures do not show a timed recovery test. Send a reference sample or squeeze-and-release video for the response you need. Approve softness, recovery and surface finish on a physical sample."
      },
      {
        "question": "What information is needed for a wholesale mushroom squishy quote?",
        "answer": "Send the selected mushroom design, dimensions, quantity for each color, logo or face artwork, packaging choice and delivery postcode. Include your required arrival date. Request tooling or sample charges, unit pricing, packaging and freight as separate items so you can compare order quantities."
      }
    ],
    "custom-pickle-squishy-stress-balls": [
      {
        "question": "Can I customize a pickle squishy or cucumber-shaped stress ball from my artwork?",
        "answer": "Yes. Send a front and side drawing, target length and thickness, colors and quantity per design. We review the PU foam shape, molded bumps and face details, then prepare a design and physical sample for approval."
      },
      {
        "question": "Where can my company logo go on a pickle stress ball?",
        "answer": "Mark your preferred logo position and its size on the front, back or side view. We review a readable area around the face and molded bumps and confirm the decoration method. Check small lettering at actual size on the approved sample."
      },
      {
        "question": "Are the two images photographs of the same finished product?",
        "answer": "No. The dark-green image is a handheld appearance reference. The lighter-green image is an AI-generated concept with a different curve, texture and face. Select one direction for development; neither image establishes the final dimensions, recovery time or approved production specification."
      },
      {
        "question": "How slowly does the pickle squeeze toy rise after squeezing?",
        "answer": "Slow-rise recovery is the requested PU foam specification, but no measured recovery time is claimed from the pictures. Send a reference sample or squeeze-and-release video for the feel you want, then approve the softness, recovery and finish on a physical sample."
      },
      {
        "question": "What should I send for a wholesale pickle squishy quotation?",
        "answer": "Send the selected design, length, width, thickness, quantity for each color, logo artwork, packaging choice and delivery postcode. Include the required arrival date. Ask for tooling or sample charges, unit pricing, packing and freight to be shown separately so quantities can be compared on the same basis."
      }
    ],
    "custom-pu-airplane-stress-ball": [
      {
        "question": "Where can my logo go on an airplane stress ball?",
        "answer": "Mark the location on a top, side or underside view of your chosen airplane. Include the intended logo width and orientation. We check the usable area around the windows, wing roots and tail, then show the artwork for approval. Review small text at actual size on the sample."
      },
      {
        "question": "Are the two aircraft pictures the same airplane stress toy?",
        "answer": "No. One reference has a red tail and gray wings; the other shows a rounded white aircraft with blue window details in an airport scene. Choose one direction for your quotation. Send body length, total wingspan and height because the images do not establish identical dimensions or scale."
      },
      {
        "question": "Can I split 1,000 pieces between the two airplane shapes?",
        "answer": "The minimum is 1,000 pieces per shape and per color. Two different aircraft shapes in one colorway each therefore start at 2,000 pieces. Send the full quantity split so the design, color and packing costs can be confirmed."
      },
      {
        "question": "What should I confirm before ordering airplane stress balls for an event?",
        "answer": "Provide the required arrival date and destination before sampling. Ask for sample approval, production and freight dates separately. On the physical sample, check the wing and tail construction, logo placement and squeeze response. Confirm protective packing and carton details for the approved aircraft."
      }
    ],
    "custom-jumbo-cookie-squishy-pillow": [
      {
        "question": "Which measurements should I send for a jumbo cookie cushion?",
        "answer": "Measure the widest point across the cookie face and the thickness from front to back with the cushion resting uncompressed. Send both dimensions with the units so we can review the size and packing."
      },
      {
        "question": "Can I specify how slowly the cookie pillow rises?",
        "answer": "Send a reference sample or a squeeze-and-release video showing the feel you want. Approve the recovery and softness on a sample at your chosen size."
      },
      {
        "question": "How many cookie cushions can I order for a custom project?",
        "answer": "Our usual factory minimum is 1,000 pieces. Send your quantity per design and color so we can confirm the minimum for your cushion size, construction and retail pack."
      },
      {
        "question": "How do I compare freight for two jumbo cookie sizes?",
        "answer": "Request two quotes with the same artwork, quantity and retail-pack format. For each size, ask for the uncompressed toy dimensions, individually packed dimensions, units per shipping carton and carton gross weight. Give the same destination postcode so the freight options can be compared on the same basis."
      },
      {
        "question": "Does jumbo mean a fixed size, and can the cookie pillow be compressed for shipping?",
        "answer": "Jumbo describes the oversized style; it is not a fixed diameter. Specify the diameter and thickness you need. Space-saving or vacuum packing must be reviewed for the selected construction. Before approval, inspect an unpacked sample for its recovered shape, surface and candy-dot details."
      }
    ],
"custom-toast-waffle-pu-squishy-toys": [
  {
    "question": "Can you make a toast, waffle or cake squishy from my drawing?",
    "answer": "Yes. Send front and side artwork, target dimensions, colors and quantity per design. We review the PU shape, prepare a 3D design and produce a physical sample for approval before bulk manufacturing."
  },
  {
    "question": "How slowly do these PU squishy toys recover?",
    "answer": "Slow-rise recovery is part of the requested PU specification, but the photos do not establish a recovery time in seconds. Request an unedited squeeze-and-release video and approve the recovery, softness and surface finish on your sample."
  },
  {
    "question": "Can I split 1,000 pieces between toast and waffle designs?",
    "answer": "The MOQ is 1,000 pieces per shape and per color. One toast design in one colorway plus one waffle design in one colorway starts at 2,000 pieces. Confirm the allocation and packaging with your quotation."
  },
  {
    "question": "What packaging is included?",
    "answer": "Individual bags, retail boxes and display artwork can be reviewed for this custom PU project. No fixed packing specification is shown. Confirm packaging dimensions, units per display, shipping-carton quantity and costs in the quotation."
  }
],
    "kawaii-smiley-banana-squishy-toys": [
      { question: "What makes these kawaii squishy toys suitable for a cute retail assortment?", answer: "The catalog style combines a yellow banana shape, a small expressive face and green tips with clear individual boxes and a matching countertop tray. Review the sample and final packaging for your store's range." },
      { question: "Are these banana squishies PU slow-rising foam toys?", answer: "This catalog style has a TPR outer shell with building block clay and petroleum jelly filling. Evaluate its filled squeeze feel and recovery on a physical sample; no PU foam construction or fixed recovery time is claimed for this item." },
      { question: "What is the wholesale MOQ for this smiley banana style?", answer: "The minimum is 1,000 pieces per style. Confirm the color allocation and retail packing with the quotation. Combining different styles in a shipment does not remove each style's minimum." },
      { question: "How are the toys packed for retail and shipping?", answer: "The catalog image shows individual clear boxes in a countertop display. Outer shipping-carton options are 144 or 288 pieces according to the product information sheet. Confirm the display count, final cartons and any partial-carton packing for your quantity." },
      { question: "Can I request custom artwork or packaging?", answer: "Send the face artwork, colors, barcode, label or display design you want for this existing style. Changes and their minimums or setup costs are reviewed before quotation. Confirm toy dimensions, packing, timing and product-specific documents with the sample." },
      { question: "What should I send for a wholesale quote?", answer: "Send the quantity, preferred retail and carton packing, destination country and postcode, required arrival date and any artwork changes. We will confirm unit pricing, availability, sample timing, dispatch and freight for the order." },
    ],
  "dumpling-squishy-blind-box": [
    {
      "question": "Can my first 1,000 dumpling squishies include two colors or different faces?",
      "answer": "A single shape in one body color starts at 1,000 toys. For the same shape in two colors, order at least 1,000 of each, or 2,000 total. If you want several printed expressions on one body color, send the artwork and quantity for each face. We will confirm the feasible split and how the approved designs can be mixed in each display."
    },
    {
      "question": "How do I compare blind-box and steamer-style packaging costs?",
      "answer": "Request two quotes for the same toy and order quantity. Specify the pieces per retail pack, packs per counter display and displays per shipping carton. Include the destination and receiving date so you can compare the packed unit cost and freight for each option."
    },
    {
      "question": "What should I send for a wholesale price on my dumpling design?",
      "answer": "Send a drawing or photo showing the crescent and pleats, target length, face artwork, and the quantities you want quoted for each body color. Include the number of toys per retail pack, destination and required arrival date. To compare a first run with a larger reorder, ask us to quote both quantities using the same design and packing, with any tooling or sample charges shown separately."
    }
  ],
  "custom-smiling-burger-squishy": [
    {
      question: "Can squishy burger toys be customized or personalized?",
      answer: "Yes. LINHAO Toys can match the bun, patty, cheese and lettuce colors to your artwork, change the face, and review a logo position on the bun or retail box. Mark the logo position on your sketch so we can check its size and legibility on the curved surface."
    },
    {
      question: "Does my burger design need a new mold?",
      answer: "A new printed face or a color change can be reviewed as a decoration change. Altering the bun silhouette, overall size or sculpted layers changes the shape. Send a side view and target dimensions so we can check whether an existing mold fits or quote new tooling."
    },
    {
      question: "What should I send for a burger squishy quote and sample?",
      answer: "Send front and side artwork, the target width and height, quantity per color, packaging choice and destination. For a promotion, include your event date. On the physical sample, check the logo at actual size, the paint boundaries between layers and how the bun recovers after squeezing."
    }
  ],
  "cat-soft-rubber-squishy-toys": [
    { question: "Which cat squishy styles can I request?", answer: "Choose the orange-and-white basket kitten with a pink bow, orange tabby with a lace collar and mint bow, or pink fantasy kitten with decorative tails. The images show separate style references; confirm availability and the quantity split for your order." },
    { question: "What is the wholesale minimum order?", answer: "Orders start at 1,000 pieces. Send the selected style, quantity per style, packing requirement and destination so we can confirm the allocation, unit price and delivery timing." },
    { question: "Are the basket, collar and gift packaging included?", answer: "Accessory inclusion varies by style and must be confirmed in the packing list. Request the exact contents, unit packing and carton quantity. Decorative scene props are not assumed included." },
    { question: "Can these decorated cat squishies be washed?", answer: "Request care instructions for the selected toy, painted finish and accessories before washing. The basket, ribbon and collar may require different care from the squeeze-toy body; no universal washing method is specified for all three styles." },
    { question: "Can I check the squeeze feel and material before ordering?", answer: "Request the selected model specification and a physical sample. Review softness, recovery, surface finish, decorative details and packing. Confirm the intended age range and product-specific documents for your destination market." },
  ],
"silicone-mushroom-night-light-squishy": [
  {
    "question": "What is the MOQ for this silicone night light squishy?",
    "answer": "MOQ is 1,000 pieces for this mushroom lamp listing. Confirm the quantity allocation across the selected models and colors in the quotation."
  },
  {
    "question": "Does the mushroom lamp support USB charging, tap control and a timer?",
    "answer": "USB charging, tap control and a timer are specified for this product range. Request the exact operating instructions, connector type and timer duration for the selected model before approving an order."
  },
  {
    "question": "Are the three pictured mushroom lamps the same model?",
    "answer": "They are separate supplied style references: a mushroom house, a red-cap character and a seated beige mushroom. Confirm the exact model, dimensions, light settings, controls and included accessories in the quotation."
  },
  {
    "question": "What does squishy mean for this silicone night light?",
    "answer": "It refers to the soft-touch silicone surface of the lamp. Review its tactile feel, tap response and construction on a model-specific sample. No measured recovery-time or squeeze-durability result is claimed from the pictures."
  },
  {
    "question": "Can I request logo or gift packaging?",
    "answer": "Send your logo placement and packaging brief with the preferred model and quantity. Feasibility, minimum quantities, cost and timing are reviewed for that lamp; original-shape electronic-lamp development is not assumed to be included."
  },
  {
    "question": "Which specifications and documents should I request?",
    "answer": "Request the exact dimensions, charging input and connector, battery specification, timer operation, runtime conditions, packing list and instructions. Review documentation for the selected finished lamp and destination market rather than assuming a general material description certifies the electrical product."
  }
],
"custom-pu-cosmetic-tube-squishy-keychain": [
  {
    "question": "Is this a cosmetic product or a working tube?",
    "answer": "No. It is a PU foam squishy toy and decorative keychain in a cosmetic tube shape. Ingredient wording and capacity markings in the supplied design are reference artwork, not toy contents or a usable cosmetic capacity."
  },
  {
    "question": "Can my brand logo and patterns be printed on the squishy?",
    "answer": "Yes. Send your logo, patterns, color references and proposed text layout. We review placement and print feasibility for the selected dimensions, then confirm readability, finish and color on the decorated sample."
  },
  {
    "question": "Can the chain, clasp and attachment be customized?",
    "answer": "Share your preferred fitting style, finish and intended use. The gold-tone fittings in the image are a design reference. Confirm the final hardware and foam connection on a physical sample, including agreed attachment checks before bulk approval."
  },
  {
    "question": "How do we approve slow rise and the surface finish?",
    "answer": "Provide a hand-feel or recovery reference and compare the finished decorated sample. Agree a recovery measurement method if seconds matter, and review print wear, surface tack and the connection area during the intended handling. The design image does not establish a measured test result."
  }
],
"custom-food-grade-silicone-squishy": [{"question":"What is the MOQ for this custom silicone squishy?","answer":"MOQ is 1,000 pieces for this silicone product. Confirm the allocation across designs and colors in the quotation."},{"question":"What packaging can be customized?","answer":"Review individual bags, printed cards, retail boxes and labels with the product. State whether a bag is for transport, display or repeated tactile use. Approve seams, closures, decoration and compatibility with the finished toy on the packed sample."},{"question":"How do we approve silicone hand feel?","answer":"Provide a physical softness and surface-tack reference. Compare the finished sample for squeeze resistance, recovery, dust pickup, residue or transfer, delicate details and the proposed cleaning method. Record actual observations; no universal recovery seconds or durability result is claimed."},{"question":"Which material documents should we request?","answer":"Request documentation identifying the exact silicone grade, formulation and intended use. Food-grade material does not automatically certify the finished toy. Review colorants, decoration, accessories and packaging for the intended age range and destination market; product-specific testing is confirmed for the project."},{"question":"Can we develop our own shape, and what is the process?","answer":"Yes. Send artwork, size, quantity split, preferred hand feel, packaging and destination. The route is feasibility review, 3D rendering, sampling, sample shipment and approval before bulk production. Silicone sampling and production timing are quoted for the final specification."}],
  "ultra-slow-rising-realistic-pu-food-squishy": [
    {
      "question": "Can you manufacture custom food squishy toys in PU?",
      "answer": "Yes. Send your original food references or artwork, dimensions, colors and quantity per design. We review the shape, molded texture, painted details and packaging before confirming the custom project."
    },
    {
      "question": "What does the moist-feeling texture mean?",
      "answer": "It describes the soft tactile effect of the PU food squishy surface. These are non-edible toys. Compare a physical sample to confirm the feel you want; appearance alone cannot establish the hand-feel."
    },
    {
      "question": "Can ultra-slow recovery be adjusted for my design?",
      "answer": "Discuss your preferred softness and recovery with the design brief. Confirm the actual response on a physical sample rather than assuming every food shape will recover at the same speed."
    },
    {
      "question": "What is the MOQ for custom PU food squishy toys?",
      "answer": "MOQ is 1,000 pieces per shape and per color. Send your design, quantity per color and packaging format for a quotation."
    },
    {
      "question": "What should I check before approving a food squishy sample?",
      "answer": "Check dimensions, molded food texture, color, hand-feel and recovery. Review the painted finish while squeezing and agree on a reference sample for production."
    },
    {
      "question": "Can you supply private-label food squishy packaging?",
      "answer": "Discuss individual bags, retail boxes, blind-box concepts, labels and assortment packing with your brief. Packaging cost and configuration are confirmed separately in the quotation."
    },
    {
      "question": "What information is needed for a custom food squishy quote?",
      "answer": "Send your artwork or food references, target dimensions, desired feel, quantity per design, packaging format, destination market and requested timing. Testing and documentation must be confirmed for the exact design, age grade and market."
    }
  ],
  "premium-custom-pu-character-figure": [
    {
      "question": "Can you manufacture a custom character squishy from my artwork?",
      "answer": "Yes. Provide artwork you own or are authorized to use, front/side/back references, dimensions and quantity per design. We review the character shape, sculpted details and painted finish before confirming development."
    },
    {
      "question": "Which character details can be customized?",
      "answer": "Discuss facial features, expression, clothing lines, colors and decorative accents. Small details and paint boundaries are reviewed on the sample to confirm what is practical for your design."
    },
    {
      "question": "Can I choose the softness and recovery of a PU figure?",
      "answer": "Share a reference for the feel and recovery you want. Confirm the result on a physical sample because the character shape and dimensions can affect the squeeze response."
    },
    {
      "question": "What is the MOQ for custom PU character figures?",
      "answer": "MOQ is 1,000 pieces per shape and per color. Send your character artwork, quantity per color and packaging format for a quotation."
    },
    {
      "question": "How should I approve the painted character sample?",
      "answer": "Check the silhouette, facial alignment, clothing details and color boundaries against your artwork. Review the finish during squeezing, then agree on the approved sample before bulk production."
    },
    {
      "question": "Can custom character squishies be supplied in blind boxes?",
      "answer": "Blind-box concepts, retail boxes, labels and assortment configurations can be discussed. Confirm artwork, packaging construction and cost in the quotation; no packaging format is assumed to be included."
    },
    {
      "question": "What should I send for a character squishy quotation?",
      "answer": "Send authorized character artwork, dimensions, colors, quantity per design, preferred feel, packaging, target market and requested timing. Confirm testing requirements for the exact item and age grade before making a compliance claim."
    }
  ]
};
  if (product.madeToOrderConcept) {
    const profile = productBuyingProfiles[product.slug];
    return [
      ...(customFAQs[product.slug] ?? []),
      ...(profile ? [{ question: "What packaging should I request?", answer: profile.packagingAnswer }] : []),
      {
        question: "What should I budget for a custom order?",
        answer: `LINHAO Toys quotes from ${product.minimumOrderQuantity.toLocaleString("en-US")} pieces per shape and color. Send a reference, target size, quantity and destination. We quote tooling, the physical sample and freight separately from the unit price.`,
      },
    ];
  }

  const manufacturingFAQs = product.customMaterial ? [
{ question: "What is the MOQ per shape and color?", answer: "MOQ is 1,000 pieces per shape and per color." },
{ question: "What is the sampling and production process?", answer: "The workflow is customer artwork, 3D rendering, sampling and sample shipment for approval. Sampling takes 12–15 days; bulk production takes 25–30 days. Confirm the schedule for your order; sample delivery and freight transit are separate." },
{ question: "Which customization options are available for this material?", answer: product.customMaterial === "PU" ? "PU supports original character, food, animal and other shapes, with custom hardness or softness, scent, colors, logos and packaging. Confirm your requirements against the approved sample." : "TPR customization uses existing molds only, including square and other available shapes. Logo printing, colors, hand feel and packaging can be customized; new TPR shapes are not currently offered." },
] : [];
  if (customFAQs[product.slug]) return [...manufacturingFAQs, ...customFAQs[product.slug]];

  const profile = productBuyingProfiles[product.slug];
  const isReadyStock = product.availability === "ready-stock";

  if (product.customMaterial) return [...manufacturingFAQs, { question: "Can I approve a sample before bulk production?", answer: "Yes. We ship the physical sample for approval after the 3D rendering and sampling stages. Review the shape, color, hand feel, decoration and packaging before approving production." }];

  if (product.detailsOnRequest) {
    return [
      {
        question: `Can ${product.name} be customized?`,
        answer: "Any color, artwork or packaging change must be reviewed against the exact product, quantity and production route before it is confirmed.",
      },
      {
        question: `What is the order quantity for ${product.name}?`,
        answer: `Orders start at ${product.minimumOrderQuantity.toLocaleString("en-US")} pieces. Send your design, quantity and destination for a quotation.`,
      },
      {
        question: "Is the color-box packaging included?",
        answer: profile?.packagingAnswer ?? "The shown packaging and exact carton configuration are confirmed with the quotation.",
      },
      {
        question: "Which compliance documents are available for this item?",
        answer: "Testing scope and available documents must be checked against the exact item, age grade and destination market. No product-specific certificate is claimed on this page before that review.",
      },
      {
        question: "What should I send for a useful quotation?",
        answer: "Send the required quantity, destination country, preferred color, packing requirement and requested receiving date.",
      },
    ];
  }

  if (isReadyStock) {
    return [
      {
        question: `Is ${product.name} available now?`,
        answer: "This is a ready-stock wholesale item. We confirm the current quantity, available colors and dispatch schedule when you send your requested quantity.",
      },
      {
        question: "What wholesale quantity can I order?",
        answer: `Orders start at ${product.minimumOrderQuantity.toLocaleString("en-US")} pieces. Send your quantity and destination so we can confirm stock, carton packing and price.`,
      },
      {
        question: "Can you provide current packing and shipping details?",
        answer: "Yes. We can confirm individual packing, outer-carton quantity, carton dimensions and shipment options after checking live inventory.",
      },
      {
        question: "Can this product be mixed with other ready-stock toys?",
        answer: "Mixed ready-stock assortments may be possible depending on the items, quantities and destination. Include your preferred assortment in the inquiry.",
      },
      {
        question: "What information should I send for a stock quotation?",
        answer: "Send your requested quantity, destination country, preferred shipping method and required receiving date. This lets us check stock and prepare a practical wholesale quotation.",
      },
    ];
  }

  return [
    {
      question: `Can ${product.name} be customized?`,
      answer: "Yes. Available options depend on the product and may include shape, dimensions, color, artwork, logo, labels and retail packaging.",
    },
    {
      question: `What is the MOQ for ${product.name}?`,
      answer: `Orders start at ${product.minimumOrderQuantity.toLocaleString("en-US")} pieces. Send your quantity by design and color, plus any printing and packaging requirements, for a quotation.`,
    },
    {
      question: "Can I approve a sample before mass production?",
      answer: "Yes. Sampling and buyer approval are part of the OEM workflow before the approved reference moves into mass production.",
    },
    {
      question: `Which packaging options are suitable for ${product.name}?`,
      answer: profile?.packagingAnswer ?? "Available directions may include individual bags, retail boxes, hangtags, display trays and multipacks. The practical option depends on product size, quantity, sales channel and destination-market labeling.",
    },
    {
      question: "Which compliance documents are available?",
      answer: "Existing documents are shown on the page where applicable. Final testing and documentation must be confirmed for the exact product, age grade and destination market.",
    },
    {
      question: "What should I send for a useful quotation?",
      answer: "Send the product reference or artwork, target dimensions, quantity per design, destination market, packaging format and requested delivery timing. A reference for softness or resistance is also useful when hand-feel matters.",
    },
  ];
}

export const INQUIRY_EMAIL = "sales@lh-industrial.com";
export const WHATSAPP_NUMBER = "8615088452259";

type WhatsAppContext = "hero" | "product" | "general";

type BuildWhatsAppUrlInput =
  | string
  | {
      productName?: string;
      productUrl?: string;
      context?: WhatsAppContext;
    };

export function buildWhatsAppUrl(input: BuildWhatsAppUrlInput = "your products"): string {
  const options =
    typeof input === "string" ? { productName: input, context: "general" as const } : input;
  const context = options.context ?? "general";

  let message =
    "Hello LINHAO Toys, I am interested in your OEM squishy products.";

  if (context === "hero") {
    message =
      "Hello LINHAO Toys, I would like factory pricing for custom squishy OEM / wholesale.";
  } else if (context === "product" && options.productName) {
    message = `Hello LINHAO Toys, I would like a quote for: ${options.productName}`;
    if (options.productUrl) message += `\n${options.productUrl}`;
  } else if (options.productName) {
    message = [
      "Hello LINHAO Toys,",
      `I am interested in ${options.productName}.`,
      "",
      "Company / brand:",
      "Estimated quantity:",
      "Target market:",
      "Packaging requirements:",
    ].join("\n");
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryMailto(productName: string, productUrl?: string): string {
  const body = [
    `Product: ${productName}`,
    ...(productUrl ? [productUrl] : []),
    "",
    "Estimated quantity:",
    "Target market:",
    "Preferred packaging:",
    "Additional requirements:",
  ].join("\n");

  return `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(productName)}&body=${encodeURIComponent(body)}`;
}

export function buildProductInquiryMailtoFromForm(
  productName: string,
  data: ProductInquiryFormData,
): string {
  const body = [
    `Product: ${productName}`,
    "",
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Project type: ${data.projectType}`,
    `Estimated quantity: ${data.quantity}`,
    `Target market: ${data.market}`,
    `Requested timeline: ${data.timeline}`,
    `Preferred packaging: ${data.packaging}`,
    `Reference link: ${data.referenceUrl}`,
    "",
    "Additional requirements:",
    data.requirements,
  ].join("\n");

  return `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(`${productName} — Inquiry`)}&body=${encodeURIComponent(body)}`;
}
