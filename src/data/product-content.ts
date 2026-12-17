/**
 * Public wording for every published product.
 *
 * - `summary` and `overview` say what the equipment is and does. They never state stock, price or warranty.
 * - `specs` come from the company profile. They start as `verified: false`; change a row to `true`
 *   only after ESSCOM has confirmed it. See OWNER_INPUT_NEEDED.md for the full inventory.
 */
export type ProductSpec = { label: string; value: string; verified: boolean };
export type ProductContent = {
  summary: string;
  overview: string;
  benefits: string[];
  audience: string;
  specs?: ProductSpec[];
};

/** Every profile-sourced value is unconfirmed until the owner checks it. */
const unconfirmed = (rows: [label: string, value: string][]): ProductSpec[] =>
  rows.map(([label, value]) => ({ label, value, verified: false }));

export const productContent: Record<string, ProductContent> = {
  // Attendance & access control
  "tf-70-biometric-terminal": {
    summary: "Fingerprint attendance terminal that also accepts RFID cards and passwords, with battery backup for power cuts.",
    overview: "The TF-70 records staff arrivals and departures at the door. Employees identify themselves by fingerprint, card or password, and the terminal keeps the log so it can be reviewed with attendance software.",
    benefits: ["Three ways to check in: fingerprint, card or password", "Keeps recording through short power cuts", "Network and USB options for collecting attendance logs"],
    audience: "Offices, schools, factories and shops that want to replace paper attendance registers.",
    specs: unconfirmed([["Identification", "Fingerprint, RFID card, password"], ["Fingerprint capacity", "3,000"], ["Log capacity", "100,000"], ["Connectivity", "TCP/IP, USB Host, RS232/485"], ["Battery backup", "4-hour lithium battery"]]),
  },
  "es-fa-1500-terminal": {
    summary: "Face and fingerprint attendance terminal with a colour touchscreen and access-control functions.",
    overview: "The ES-FA 1500 identifies people by face or fingerprint, with card and password as further options. It can be used for attendance records and for controlling entry at a door.",
    benefits: ["Contact-free check-in using face recognition", "Touchscreen that is simple for staff to follow", "Attendance and door access in one device"],
    audience: "Offices, hospitals and institutions that prefer face recognition.",
    specs: unconfirmed([["Face capacity", "700"], ["Fingerprint capacity", "3,000 (expandable to 10,000)"], ["Card capacity", "10,000"], ["Log capacity", "100,000"], ["Display", "4.3-inch TFT touchscreen"], ["Processor", "Multi-Bio 600, 630 MHz"], ["Memory", "256 MB Flash, 64 MB SDRAM"]]),
  },
  "es-400da-rfid-terminal": {
    summary: "Card and password attendance terminal for sites with a large number of cardholders.",
    overview: "The ES-400DA records attendance when a person taps an RFID card or enters a password. Its Wiegand output lets it work as part of a wider access-control setup.",
    benefits: ["Quick tap-and-go check-in", "Large card capacity for big teams", "Can form part of a door access system"],
    audience: "Factories, campuses and offices that already use ID cards or prefer cards to biometrics.",
    specs: unconfirmed([["Identification", "RFID card, password"], ["Card capacity", "30,000"], ["Log capacity", "100,000"], ["Output", "Wiegand"]]),
  },
  "es-5000a-biometric-terminal": {
    summary: "Biometric terminal that combines staff attendance with door access control.",
    overview: "The ES-5000A accepts a fingerprint, RFID card or password. It records the attendance event and can be used to manage who may enter a controlled area.",
    benefits: ["One terminal for attendance and entry", "Fingerprint, card and password identification", "Network, USB and serial connection options"],
    audience: "Workplaces that need attendance records and controlled entry at the same door.",
    specs: unconfirmed([["Identification", "Fingerprint, RFID card, password"], ["Fingerprint capacity", "3,000"], ["Log capacity", "100,000"], ["Connectivity", "TCP/IP, USB Host, RS232/485"]]),
  },
  "facial-attendance-terminals": {
    summary: "Attendance terminals that recognise a face instead of a card or fingerprint.",
    overview: "Facial attendance terminals record arrivals and departures when a person looks at the device. They suit sites where fingerprints are hard to read, such as workshops and kitchens.",
    benefits: ["No contact with the device", "Nothing to carry or lose", "Useful where fingerprints are worn or hands are dirty"],
    audience: "Offices, hospitals, kitchens and workshops.",
  },
  "fingerprint-attendance-terminals": {
    summary: "Fingerprint terminals for recording staff attendance accurately.",
    overview: "Each employee registers a fingerprint once, then uses it to check in and out. Records are tied to the person, which makes it difficult to sign in for a colleague.",
    benefits: ["Helps stop staff signing in for each other", "No cards to issue or replace", "Clear daily records for payroll"],
    audience: "Offices, schools, shops and factories of any size.",
  },
  "rfid-attendance-readers-cards": {
    summary: "RFID readers and ID cards for fast check-in and door entry.",
    overview: "An RFID reader identifies a person from a card held near it. The same card can be used for attendance, door access or as a staff identity card.",
    benefits: ["Fast check-in at busy times", "Lost cards can be cancelled and replaced", "One card for identity, attendance and entry"],
    audience: "Offices, schools, gyms and residential buildings.",
  },
  "biometric-access-control-system": {
    summary: "A complete door-access setup: biometric reader, electric lock and exit control.",
    overview: "The reader checks a fingerprint, card or password and releases the lock for authorised people. An exit control on the inside lets people leave easily.",
    benefits: ["Only authorised people can enter", "No keys to copy or lose", "Reader, lock and exit control planned together"],
    audience: "Server rooms, cash offices, stores, laboratories and private office areas.",
  },
  "magnetic-door-lock": {
    summary: "Electromagnetic lock that holds a door shut until the access system releases it.",
    overview: "A magnetic lock pairs an electromagnet on the frame with a metal plate on the door. It has no moving parts and opens when a reader or exit button cuts the power.",
    benefits: ["No moving parts to wear out", "Releases when power is removed", "Works with card, biometric and keypad readers"],
    audience: "Glass, wood and metal doors in offices, banks and shops.",
  },
  "electric-bolt-lock": {
    summary: "Electrically operated bolt lock for doors on an access-control system.",
    overview: "An electric bolt lock moves a solid bolt into the door or frame. It is released by a card reader, biometric terminal or exit button.",
    benefits: ["Solid bolt for a firm hold", "Compact fitting in the door frame", "Works with access-control readers"],
    audience: "Office, shop and glass doors that need controlled entry.",
  },
  "gsm-panic-alarm": {
    summary: "Security alarm that sends an alert over the mobile network when it is triggered.",
    overview: "A GSM alarm uses a mobile SIM instead of a landline to raise an alert. A panic button lets staff call for help quickly in an emergency.",
    benefits: ["No landline required", "Staff can raise an alert at the press of a button", "Suits sites that are empty overnight"],
    audience: "Shops, banks, jewellers, offices and homes.",
  },

  // Office & presentation
  "multimedia-projector": {
    summary: "Projectors for meetings, classrooms and presentations.",
    overview: "A multimedia projector shows a computer or video source on a large screen or wall, so a whole room can follow along.",
    benefits: ["Large picture for group viewing", "Connects to laptops and video sources", "Ceiling or table placement"],
    audience: "Meeting rooms, classrooms, training centres and halls.",
  },
  "projector-screens": {
    summary: "Projection screens that give a sharper, more even picture than a bare wall.",
    overview: "A projection screen provides a flat, reflective surface for a projector. Tripod models can be moved between rooms and folded away after use.",
    benefits: ["Clearer image than a painted wall", "Portable tripod option", "Packs away when not needed"],
    audience: "Offices, schools, training centres and events.",
  },
  "paper-shredder": {
    summary: "Shredders for destroying confidential paper documents.",
    overview: "A paper shredder cuts documents into strips or small pieces, so private information cannot easily be read after it is thrown away.",
    benefits: ["Protects customer and company information", "Keeps paper waste tidy", "Simple for any staff member to use"],
    audience: "Banks, offices, hospitals, law firms and government departments.",
  },
  "fire-alarm-system": {
    summary: "Fire alarm equipment: control panel, detectors, call points and sounders.",
    overview: "Detectors and manual call points report to a central panel, which sounds the alarm across the building. The layout is planned around the building and its exits.",
    benefits: ["Early warning for people in the building", "Central panel for monitoring the system", "Automatic detectors and manual call points"],
    audience: "Offices, factories, hospitals, schools and commercial buildings.",
  },

  // POS & retail
  "pos-touch-system": {
    summary: "Complete touchscreen checkout with customer display, receipt printer, keyboard and cash drawer.",
    overview: "The POS touch system brings the main checkout equipment together in one station, so staff can ring up sales, print receipts and manage cash from a single counter.",
    benefits: ["Checkout equipment in one matching set", "Touchscreen speeds up order entry", "Customer display shows the total clearly"],
    audience: "Supermarkets, restaurants, pharmacies and retail shops.",
    specs: unconfirmed([["Touch panel", "Five-wire resistive"], ["Processor", "Intel Atom 1.8"], ["RAM", "2 GB"], ["Storage", "160 GB HDD"]]),
  },
  "pos-terminal": {
    summary: "Point-of-sale terminal with display, thermal printer, keyboard and cash drawer.",
    overview: "The POS terminal handles billing at the counter. Combined with POS software, it records sales and prints customer receipts.",
    benefits: ["Faster billing than writing by hand", "Printed receipts for every sale", "Sales recorded in one place"],
    audience: "Retail shops, pharmacies, cafés and service counters.",
    specs: unconfirmed([["Processor", "Intel Atom 1.8"], ["RAM", "1 GB"], ["Storage", "80 GB HDD"]]),
  },
  "electronic-cash-register": {
    summary: "Stand-alone cash register with a programmable keyboard, customer display and built-in printer.",
    overview: "An electronic cash register totals sales, prints receipts and stores cash without needing a computer. Common items can be assigned to their own keys.",
    benefits: ["No computer required", "Programmable keys for common items", "Built-in receipt printer"],
    audience: "Small shops, bakeries, canteens and restaurants.",
    specs: unconfirmed([["Item (PLU) capacity", "15,000"], ["Receipt roll", "58 mm, internal"]]),
  },
  "es-1250-laser-scanner": {
    summary: "The ES-1250 is a laser barcode scanner for checkout and stock work.",
    overview: "The ES-1250 reads printed barcodes and sends them to a POS terminal or computer, so prices and item codes do not need to be typed.",
    benefits: ["Faster checkout", "Fewer typing mistakes", "Useful for stock counts as well as sales"],
    audience: "Shops, pharmacies, warehouses and libraries.",
  },
  "laser-barcode-scanner": {
    summary: "Laser scanners that read printed barcodes quickly at the counter.",
    overview: "A laser barcode scanner reads the code on a product and passes it to the POS system or stock software.",
    benefits: ["Quick, accurate item entry", "Shorter queues at the till", "Works for sales and stock counts"],
    audience: "Retail counters, pharmacies and warehouses.",
  },
  "wired-barcode-scanner": {
    summary: "Corded barcode scanner for fixed checkout counters.",
    overview: "A wired scanner connects directly to a POS terminal or computer. It needs no charging and always stays at its counter.",
    benefits: ["No battery to charge", "Always at the counter when needed", "Simple connection to a POS or computer"],
    audience: "Fixed checkout counters and service desks.",
  },
  "wireless-barcode-scanner": {
    summary: "Cordless barcode scanner for shops, storerooms and large items.",
    overview: "A wireless scanner runs on a battery and sends codes to a USB receiver, so staff can scan items away from the counter.",
    benefits: ["Scan heavy or bulky items without lifting them", "No cable across the counter", "Handy for storeroom stock counts"],
    audience: "Warehouses, hardware shops and supermarkets.",
  },
  "omnidirectional-barcode-scanner": {
    summary: "Hands-free scanner that reads barcodes from many angles.",
    overview: "An omnidirectional scanner sits on the counter and reads a barcode without the cashier having to line it up, which leaves both hands free.",
    benefits: ["No need to line up the barcode", "Hands-free scanning", "Suited to busy checkouts"],
    audience: "Supermarkets, superstores and high-volume counters.",
  },
  "thermal-receipt-printer": {
    summary: "Thermal printers for fast, quiet receipts without ink or ribbon.",
    overview: "A thermal receipt printer uses heat-sensitive paper, so there is no ink to replace. Models for 58 mm and 80 mm paper are the common choices.",
    benefits: ["No ink or ribbon to buy", "Quick and quiet printing", "Compact enough for a small counter"],
    audience: "Shops, restaurants, pharmacies and ticket counters.",
  },
  "pos-cash-drawer": {
    summary: "Cash drawer that connects to a POS or receipt printer and keeps notes and coins sorted.",
    overview: "A cash drawer keeps takings in order at the counter. Connected to a POS or receipt printer, it can open automatically when a sale is completed.",
    benefits: ["Notes and coins kept in order", "Opens as part of the sale", "Fits under or beside the till"],
    audience: "Any shop, restaurant or counter that takes cash.",
  },
  "desktop-thermal-transfer-printer": {
    summary: "Desktop printer for durable barcode labels, price tags and stickers.",
    overview: "A thermal transfer printer uses a ribbon to print labels that resist fading. It suits product barcodes, shelf labels and asset tags.",
    benefits: ["Long-lasting printed labels", "Print only the quantity you need", "Compact desktop size"],
    audience: "Retailers, warehouses, manufacturers and pharmacies.",
    specs: unconfirmed([["Print speed", "4 ips"], ["Resolution", "203 DPI"], ["Maximum print width", "104 mm"], ["Maximum print length", "1,016 mm"], ["Memory", "2 MB DRAM, 2 MB Flash"]]),
  },

  // Queue management
  "ess-queue-management-system": {
    summary: "Ticket-based queue system with a ticket kiosk, counter displays and operator keypads working together.",
    overview: "Visitors take a numbered ticket, wait comfortably and go to the counter shown on the display when their number is called. Staff call the next ticket from a keypad at the counter.",
    benefits: ["Fair, visible order for every visitor", "Less crowding around the counters", "Staff call the next visitor from the counter"],
    audience: "Banks, hospitals, utility offices, government departments and customer service centres.",
  },
  "queue-ticket-kiosk": {
    summary: "Freestanding kiosk that gives each visitor a numbered queue ticket.",
    overview: "The ticket kiosk stands near the entrance. A visitor takes a printed ticket and waits for that number to be called.",
    benefits: ["Visitors can take a seat instead of standing in line", "Clear starting point at the entrance", "A numbered place for every visitor"],
    audience: "Banks, hospitals, utility offices and service centres.",
  },
  "queue-counter-display": {
    summary: "Display that shows which ticket number is being served at each counter.",
    overview: "A counter display sits above or beside each service point. When staff call the next ticket, the number appears so the visitor knows where to go.",
    benefits: ["Visitors see their turn at a glance", "Less need to call names aloud", "Matches every ticket to a counter"],
    audience: "Any service hall with more than one counter.",
  },
  "queue-operator-keypad": {
    summary: "Counter keypad that staff use to call the next ticket.",
    overview: "The operator keypad sits on the counter. Staff use it to call the next number, and the counter display updates for waiting visitors.",
    benefits: ["Call the next visitor without leaving the counter", "Small footprint on the desk", "Very little training needed"],
    audience: "Tellers, receptionists and service-desk staff.",
  },

  // CCTV
  "outdoor-speed-dome-camera": {
    summary: "Outdoor dome camera that can turn, tilt and zoom to cover a wide area.",
    overview: "A speed dome moves quickly between views, so one camera can watch several parts of a site. Operators can zoom in on activity as it happens.",
    benefits: ["One camera covers a wide area", "Zoom in for detail", "Housing designed for outdoor use"],
    audience: "Car parks, warehouses, campuses and building perimeters.",
  },
  "indoor-speed-dome-camera": {
    summary: "Indoor dome camera that moves between views to cover large open rooms.",
    overview: "An indoor speed dome can be pointed at different areas of a hall or shop floor, reducing the number of fixed cameras needed.",
    benefits: ["Covers large rooms with fewer cameras", "Neat dome shape", "View can be changed while monitoring"],
    audience: "Halls, shopping centres, banks and warehouses.",
  },
  "es-0022-outdoor-dome": {
    summary: "The ES-0022 is an outdoor high-speed dome camera for wide-area monitoring.",
    overview: "The ES-0022 is made for outdoor positions where a single moving camera needs to watch a large area, such as a yard, gate or car park.",
    benefits: ["Suited to large outdoor areas", "Moves between different views", "Dome housing hides the camera direction"],
    audience: "Factories, car parks, housing societies and institutions.",
  },
  "es-1200sd-outdoor-dome": {
    summary: "Outdoor dome camera with preset positions, patrol tracks and privacy masking.",
    overview: "The ES-1200SD can move between saved positions automatically. Privacy masks block out areas that should not be recorded, and its die-cast aluminium housing is built for outdoor use.",
    benefits: ["Automatic patrol between saved views", "Privacy masks for sensitive areas", "Alarm inputs can be linked to other devices"],
    audience: "Industrial sites, campuses, car parks and public buildings.",
    specs: unconfirmed([["Preset positions", "128"], ["Patrol tracks", "6, with 256 preset positions each"], ["Privacy masks", "6"], ["Control interface", "RS485"], ["Alarm connections", "4 inputs, 1 output"]]),
  },
  "es-900p-weatherproof-camera": {
    summary: "Weatherproof colour camera with infrared LEDs for day and night recording.",
    overview: "The ES-900P is a fixed outdoor camera. Infrared LEDs light the scene after dark, so entrances and boundaries can be watched around the clock.",
    benefits: ["Infrared night vision", "Weatherproof body for outdoor walls", "Colour picture in daylight"],
    audience: "Homes, shops, factories and boundary walls.",
    specs: unconfirmed([["Image sensor", "1/3-inch Sony Super HAD CCD"], ["Resolution", "600 TVL"], ["Infrared LEDs", "36"], ["Infrared range", "60 m"], ["Power", "DC 12 V, 500 mA"]]),
  },
  "es-600p-weatherproof-camera": {
    summary: "Weatherproof colour camera with infrared night vision for gates, walls and driveways.",
    overview: "The ES-600P is a fixed outdoor camera that keeps a steady view of one area. Infrared LEDs allow it to record in darkness.",
    benefits: ["Infrared night vision", "Weatherproof body", "Simple fixed view of one area"],
    audience: "Homes, shops, offices and small sites.",
    specs: unconfirmed([["Image sensor", "1/3-inch Sony Super HAD CCD"], ["Resolution", "480 TVL"], ["Infrared LEDs", "36"], ["Infrared range", "60 m"], ["Power", "DC 12 V, 500 mA"]]),
  },
  "es-700p-camera": {
    summary: "Weatherproof infrared camera for short and medium distances.",
    overview: "The ES-700P suits places where the subject is fairly close to the camera, such as a doorway, shopfront or small yard.",
    benefits: ["Infrared night vision", "Weatherproof body", "A good fit for doorways and shopfronts"],
    audience: "Homes, shops and small offices.",
    specs: unconfirmed([["Image sensor", "1/4-inch Sony CCD"], ["Resolution", "420 TVL"], ["Infrared LEDs", "36"], ["Infrared range", "20–30 m"]]),
  },
  "es-300p-dome-camera": {
    summary: "Compact indoor dome camera with infrared for dark rooms.",
    overview: "The ES-300P is a dome camera for indoor spaces. Its infrared LEDs keep the room visible after the lights are turned off.",
    benefits: ["Discreet dome shape", "Sees in the dark indoors", "Camera direction is hard to judge from below"],
    audience: "Shops, offices, corridors and reception areas.",
    specs: unconfirmed([["Image sensor", "1/3-inch Sony Super CCD"], ["Resolution", "420 TVL"], ["Infrared LEDs", "35"], ["Infrared range", "15 m"], ["Power", "DC 12 V, 500 mA"]]),
  },
  "es12-ptz-camera": {
    summary: "Outdoor PTZ camera with pan, tilt and zoom for active monitoring.",
    overview: "The ES12 lets an operator follow movement and zoom in on detail. Its weatherproof housing is made for outdoor mounting.",
    benefits: ["Follow and zoom in on activity", "Weatherproof housing", "One camera for several views"],
    audience: "Control rooms, car parks, campuses and industrial sites.",
    specs: unconfirmed([["Low-light rating", "0.7 lux"]]),
  },
  "indoor-color-ccd-camera": {
    summary: "Indoor colour camera for fixed monitoring of rooms and entrances.",
    overview: "An indoor colour camera gives a steady view of one area, such as a counter, entrance or corridor.",
    benefits: ["Constant view of one area", "Colour picture helps identification", "Mounts on a wall or ceiling bracket"],
    audience: "Shops, offices, schools and reception areas.",
  },
  "video-recording-system": {
    summary: "Digital video recorder that stores footage from your CCTV cameras.",
    overview: "The recorder is the centre of a CCTV system. It collects the picture from each camera, stores it and lets you play back events later.",
    benefits: ["Play back footage when something happens", "All cameras recorded in one place", "Storage sized to the days you need to keep"],
    audience: "Any site with more than one CCTV camera.",
  },
  "cctv-monitoring-equipment": {
    summary: "Screens and control equipment for watching CCTV cameras live.",
    overview: "Monitoring equipment brings several camera views together for a guard or control room, so activity can be seen as it happens.",
    benefits: ["Several cameras in one place", "Staff can respond as events happen", "Suits a guard desk or a full control room"],
    audience: "Security desks, control rooms and large sites.",
  },

  // Digital signage
  "smd-digital-pole-streamer-p6": {
    summary: "Outdoor P6 LED screen designed to be mounted on a street or lamp pole.",
    overview: "A pole streamer is a tall LED screen for roadsides and walkways. It shows changing messages and adverts where printed banners would need replacing.",
    benefits: ["Change the message without printing", "Visible to passing traffic", "Uses existing pole positions"],
    audience: "Housing societies, municipalities, malls and advertisers.",
  },
  "outdoor-p4-led-module": {
    summary: "Outdoor P4 LED module with a high refresh rate for building large video screens.",
    overview: "LED modules join together to make a screen of the size you need. P4 means a 4 mm gap between pixels, and a high refresh rate helps the screen look steady on camera.",
    benefits: ["Build a screen to suit the space", "Steadier picture on camera", "Modules join to make larger displays"],
    audience: "Shopfronts, event stages, malls and advertisers.",
  },
  "p3-outdoor-smd-screen": {
    summary: "Outdoor P3 SMD screen for detailed pictures at closer viewing distances.",
    overview: "P3 means a 3 mm gap between pixels, which keeps text and images clear when people stand fairly close, such as at an entrance or shopfront.",
    benefits: ["Fine detail at close range", "Moving content attracts attention", "Content can be changed without printing"],
    audience: "Retail fronts, showrooms, malls and entrances.",
  },
  "led-smd-screens-gtp": {
    summary: "LED and SMD display screens for advertising and public information.",
    overview: "LED screens show bright video, text and images. Screen size and pixel pitch are chosen for the space and the viewing distance.",
    benefits: ["Bright, eye-catching content", "Sizes to suit the location", "One screen replaces many printed posters"],
    audience: "Retailers, event organisers, institutions and advertisers.",
  },

  // IT & communication
  "telephone-exchange": {
    summary: "PABX telephone exchange for internal calls and shared outside lines.",
    overview: "A PABX connects the phones in a building. Staff can call each other by extension, transfer calls and share a small number of outside lines.",
    benefits: ["Internal calls between extensions", "Transfer callers to the right person", "Fewer outside lines needed"],
    audience: "Offices, hotels, hospitals and schools.",
  },
  "fax-machine": {
    summary: "Fax machines for organizations that still exchange documents by phone line.",
    overview: "A fax machine sends and receives paper documents over a telephone line, with a printed copy at the other end.",
    benefits: ["Works over a normal phone line", "Produces a paper copy immediately", "No computer required"],
    audience: "Banks, government offices, hospitals and law firms.",
  },
  "audio-conference-system": {
    summary: "Conference audio equipment so everyone in the room can be heard clearly.",
    overview: "A conference speakerphone picks up voices around the table and plays the other side clearly, so group calls work without passing a handset around.",
    benefits: ["The whole room can join one call", "Clearer sound than a mobile on speaker", "Easy to move between rooms"],
    audience: "Meeting rooms, boardrooms and training rooms.",
  },
  "computer-laptop-it": {
    summary: "Laptops and IT equipment for office and business use.",
    overview: "Tell us how the computers will be used and how many you need, and we can discuss a suitable specification for your team.",
    benefits: ["Options matched to the work", "For single or bulk requirements", "Can be planned with networking and phones"],
    audience: "Offices, schools, start-ups and institutions.",
  },
  "networking-equipment": {
    summary: "Networking equipment that connects computers, phones, cameras and terminals.",
    overview: "A reliable network supports everything else in the building, from internet access to CCTV and attendance terminals. Equipment is chosen for the number of devices and the layout.",
    benefits: ["One network for computers, cameras and terminals", "Planned around your building", "Room to add devices later"],
    audience: "Offices, schools, clinics and multi-floor buildings.",
  },

  // Power
  "maintenance-free-battery": {
    summary: "Sealed batteries for UPS and backup systems that need no topping up.",
    overview: "A sealed maintenance-free battery does not need water added. It stores energy for UPS units, alarms and other backup equipment.",
    benefits: ["No water to refill", "Sealed casing", "Suits UPS and alarm systems"],
    audience: "Homes, offices, shops and equipment rooms.",
  },
  generator: {
    summary: "Generators that keep essential equipment running during load shedding.",
    overview: "A generator supplies electricity when the grid is down. The right size depends on which equipment must stay on and for how long.",
    benefits: ["Power during long outages", "Sized to your essential load", "Can work alongside a UPS"],
    audience: "Offices, shops, clinics, factories and homes.",
  },

  // Lockers
  "techno-smart-lockers": {
    summary: "Electronic lockers for secure parcel collection and shared storage.",
    overview: "Smart lockers let people drop off and collect items without a member of staff present. A web-based application manages access and provides usage reports.",
    benefits: ["Collection without waiting for staff", "Access managed from a web application", "Usage data and reporting"],
    audience: "Workplaces, universities, apartment buildings and healthcare facilities.",
  },

  // Solar
  "solar-panels": {
    summary: "Solar panels that turn sunlight into electricity for homes and businesses.",
    overview: "Solar panels reduce the electricity you draw from the grid. The number of panels depends on your daily use and available roof space. Our solar load calculator gives a first estimate.",
    benefits: ["Draw less electricity from the grid", "Useful during daytime load shedding with the right system", "Panels can be added as needs grow"],
    audience: "Homes, shops, offices, schools and farms.",
  },
  "solar-panel-mounting-structures": {
    summary: "Frames and stands that hold solar panels at the correct angle.",
    overview: "Mounting structures fix panels securely to a roof or the ground. The right angle and spacing help the panels collect more sunlight.",
    benefits: ["Holds panels at a suitable angle", "Roof or ground placement", "Leaves space for cleaning and airflow"],
    audience: "Home, commercial and farm solar systems.",
  },

  // Physical security
  "automatic-sliding-gates": {
    summary: "Motorised sliding gates for driveways, factories and compounds.",
    overview: "A motorised gate slides along the boundary wall, so it needs no space to swing open. It can be opened without anyone leaving a vehicle or guard post.",
    benefits: ["No swing space needed", "Opens without leaving the vehicle", "Can be linked to access control"],
    audience: "Homes, factories, warehouses and housing societies.",
  },
  "road-blockers": {
    summary: "Heavy-duty barriers that rise from the road to stop unauthorised vehicles.",
    overview: "A road blocker is a steel barrier set into the road surface. It stays level for authorised traffic and rises to stop a vehicle at a secure entrance.",
    benefits: ["Strong physical barrier to vehicles", "Level with the road when lowered", "Controlled from a guard post"],
    audience: "Government buildings, embassies, banks and high-security sites.",
  },
  "turnstile-gates": {
    summary: "Pedestrian turnstiles that let one person through at a time.",
    overview: "A turnstile controls foot traffic at an entrance. Linked to a card or biometric reader, it opens for authorised people.",
    benefits: ["One person at a time", "Can work with card and biometric readers", "Keeps busy entrances orderly"],
    audience: "Factories, offices, gyms, stadiums and transport stations.",
  },
  "parking-barriers-bollards": {
    summary: "Barrier arms and bollards for controlling vehicles at car parks and entrances.",
    overview: "A barrier arm lifts to let approved vehicles in, while bollards protect walkways and buildings from traffic.",
    benefits: ["Controls who can park", "Protects pedestrians and shopfronts", "Can be operated by a guard or access system"],
    audience: "Car parks, offices, malls, hospitals and housing societies.",
  },
};
