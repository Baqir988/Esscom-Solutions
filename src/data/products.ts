import type { Product, CatalogItem, MediaAsset } from "@/types/catalog";
import { productCategories, getProductCategory } from "./product-categories";
import mediaData from "./profile-catalog-media";
import { enquiryHref } from "../lib/contact";
import { productContent } from "./product-content";
import { categoryMedia, getApprovedMedia } from "./media";
import type { EquipmentVisual } from "@/types/solution";
/** [slug, name, internal source note (never rendered), model, media id] */
type Seed=[string,string,string,string?,number?];
const seeds:Record<string,Seed[]>={
"biometric-access-control":[
["tf-70-biometric-terminal","TF-70 Biometric Attendance System","Fingerprint attendance terminal with attendance logs and management software references.","TF-70",208],
["es-fa-1500-terminal","ES-FA 1500 Facial & Fingerprint Terminal","Facial and fingerprint terminal with optional RFID/password identification, display, camera, storage and access-control functions.","ES-FA 1500",234],
["es-400da-rfid-terminal","ES-400DA RFID Attendance System","RFID/password attendance terminal described with card/log capacity, management software and access-control connections.","ES-400DA",185],
["es-5000a-biometric-terminal","ES-5000A Biometric Access & Attendance System","Biometric access and attendance terminal described with fingerprint, RFID and password identification.","ES-5000A",208],
["tf-150-portable-terminal","TF-150 Portable Biometric Attendance System","Portable attendance-system category identified in the profile; model details and current availability are not provided.","TF-150",208],
["facial-attendance-terminals","Facial Attendance Terminals","Facial attendance devices are listed; the exact model mapping for the nearby specification block is unclear.","",234],
["fingerprint-attendance-terminals","Fingerprint Attendance Terminals","Fingerprint-based attendance equipment is described across multiple biometric terminal entries.","",208],
["rfid-attendance-readers-cards","RFID Readers & Identification Cards","RFID readers and cards are shown for attendance and access identification.","",185],
["biometric-access-control-system","Biometric Access Control System","Combined access control category shown with fingerprint, RFID, password, door lock and exit control elements.","",220],
["magnetic-door-lock","Electric Magnetic Door Lock","Electric magnetic lock and armature plate shown as access-control equipment.","",182],
["electric-bolt-lock","Electric Bolt Lock","Electric bolt lock listed and illustrated in the access-control section.","",181],
["electric-cosey-lock","Electric Cosey Lock","An electric Cosey lock is named; exact type and model require confirmation.","",181],
["digital-exit-button","Digital Exit Button","Exit button shown as a supporting access-control component.","",181],
["hr-management-software","Complete HR Management Software","Complete HR management software mentioned with biometric attendance products; modules and compatibility are unspecified.","",208],
["walk-through-gate","Walk-Through Security Gate","A walk-through gate is listed in wider security equipment material; division ownership is unclear.","",185],
["gsm-panic-alarm","GSM Panic Alarm","A GSM panic-alarm category is listed alongside security equipment in the profile.","",185]],
"office-presentation":[
["multimedia-projector","Multimedia Projector","Multimedia projectors are listed among the profile's office automation and presentation equipment.","",186],
["projector-screens","Projector Screens","Projection screens are listed with multimedia presentation equipment.","",187],
["paper-shredder","Paper Shredder","Paper shredders appear in the company introduction and office equipment references.","",196],
["fire-alarm-system","Fire Alarm System","A fire alarm system is listed among presentation and security equipment categories.","",189],
["photocopier","Photocopier","Photocopiers are named in the historical group introduction; models and current supply are unspecified."],
["computer-accessories","Computer Accessories","Computer accessories are explicitly listed in the profile introduction as a broad office-technology category."],
["laser-printer","Laser Printer","Laser printers are included in the historical group product list; no model is identified."],
["printer-scanner","Printers & Scanners","Printers and scanners are listed as broad office product categories."],
["typewriter","Typewriter","Typewriters are named in the historical company introduction as an office product category."],
["laminator","Laminator","Laminators appear in the historical group product list."],
["binding-machine","Binding Machine","Binding equipment is named in the historical product list; specific configuration is not provided."],
["label-machine","Label Machine","Label machines are named in the historical group product list."],
["bank-note-counter","Bank Note Counter","Bank note counters are listed as an office product category; model and capabilities are unspecified."],
["office-paper-products","Office Paper & Label Products","Barcode labels and label stickers are listed in the wider office/POS context."],
["portable-dvd-player","Portable DVD Players","Portable DVD players appear in the historical introduction; current models are not identified."],
["bluetooth-devices","Bluetooth Devices","Bluetooth devices are mentioned without model detail."],
["musical-instruments","Musical Instruments","Musical instruments appear in the broad historical product listing; range is unspecified."],
["water-dispenser","Water Dispenser","Water dispensers appear in the historical introduction; model information is unavailable."],
["office-automation-equipment","Office Automation Equipment","Broad historical group-level category covering products listed in this catalog."]],
"pos-retail":[
["pos-touch-system","POS Touch System","All-in-one touchscreen POS configuration shown with customer display, receipt printer, keyboard and cash drawer.","",253],
["pos-terminal","POS Terminal","POS terminal configuration described with display, thermal printer, keyboard and cash drawer.","",298],
["electronic-cash-register","Electronic Cash Register","Cash register shown with programmable keyboard, customer display and internal receipt printer.","",300],
["es-1250-laser-scanner","ES-1250 Laser Barcode Scanner","The profile labels a laser scanner ES-1250; no complete specification block is clearly mapped to it.","ES-1250",250],
["laser-barcode-scanner","Laser Barcode Scanner","Laser barcode scanner category shown with scanner accessories and interface references.","",250],
["wired-barcode-scanner","Wired Barcode Scanner","Wired barcode scanner shown with USB, serial, parallel and PS/2 interface references.","",250],
["wireless-barcode-scanner","Wireless Barcode Scanner","Wireless scanner category shown; battery and USB receiver appear in the profile.","",250],
["omnidirectional-barcode-scanner","Omnidirectional Barcode Scanner","Omni barcode scanner named in the POS section.","",250],
["thermal-receipt-printer","Thermal Receipt Printer","Thermal receipt printers listed in multiple configurations, including 58 mm and 80 mm paper widths.","",252],
["dot-matrix-printer","Mini Dot Matrix Printer","Serial impact dot-matrix printer listed with bi-directional printing and 76 mm paper width.","",252],
["pos-cash-drawer","POS Cash Drawer","Cash drawers shown with one configuration listing five bills, five coins and RJ11 connection.","",303],
["pos-paper-rolls","POS Paper Rolls","Thermal, carbon and plain paper rolls and label stickers are listed as POS consumables."],
["desktop-thermal-transfer-printer","Desktop Thermal Transfer Barcode Printer","Printer shown with speed, memory, resolution and media-size details.","",294],
["label-printing-scale","Label Printing Scale","Label printing scale is identified in POS imagery; extracted text does not provide its specifications."],
["pos-software","POS Software","POS software is named in the product line; features and hardware compatibility are unspecified."]],
"queue-management":[
["ess-queue-management-system","ESS-Queue Management System","The profile explicitly names ESS-Queue Management and describes ticketing and service-counter use.","",332],
["queue-ticket-kiosk","Queue Ticket Kiosk","Freestanding ticket-issuing kiosk shown in Queue Management section.","",332],
["queue-counter-display","Queue Counter Display","Counter displays shown presenting queue ticket identifiers.","",328],
["queue-operator-keypad","Queue Counter Operator Keypad","Counter operator keypad shown alongside queue display equipment.","",331]],
"cctv-surveillance":[
["outdoor-speed-dome-camera","Outdoor High-Speed Dome Camera","High-speed outdoor dome camera listed; exact mapping to the PTZ model descriptions needs confirmation.","",356],
["indoor-speed-dome-camera","Indoor Speed-Dome Camera","Indoor speed-dome camera category listed in CCTV product line.","",369],
["es-0022-outdoor-dome","ES-0022 Outdoor High-Speed Dome Camera","The profile associates ES-0022 with an outdoor high-speed dome-camera listing; no dependable specifications are mapped to it.","ES-0022",356],
["es-1200sd-outdoor-dome","ES-1200SD Outdoor Dome Camera","Profile describes die-cast aluminum housing, presets, cruise tracks, privacy masking and alarm I/O.","ES-1200SD",356],
["es-900p-weatherproof-camera","ES-900P Weatherproof Color IR Camera","Weatherproof color IR camera specification listed under ES-900P.","ES-900P",365],
["es-600p-weatherproof-camera","ES-600P Weatherproof Color IR Camera","Weatherproof color IR camera specification listed under ES-600P.","ES-600P",365],
["es-700p-camera","ES-700P Weatherproof Color IR Camera","Weatherproof color IR camera entry lists Sony CCD and infrared LEDs.","ES-700P",365],
["es-300p-dome-camera","ES-300P Indoor Color IR Dome Camera","Indoor color IR dome camera specification listed under ES-300P.","ES-300P",369],
["es12-ptz-camera","ES12 High-Speed Outdoor PTZ Camera","Outdoor high-speed zoom dome described with pan/tilt/zoom, low-light rating and weatherproof housing.","ES12",356],
["indoor-color-ccd-camera","Indoor Color CCD Camera","Indoor color CCD camera listed; model mapping is not confirmed.","",369],
["video-recording-system","Digital Video Recording System","Digital video recording system listed; formats and channel capacity are not supplied.","",340],
["camera-lenses-brackets","Camera Lenses & Brackets","Lenses and camera brackets listed as CCTV supporting equipment.","",365],
["cctv-monitoring-equipment","CCTV Monitoring Equipment","Monitoring screens and control equipment appear in imagery; exact models/functions unspecified.","",340]],
"digital-signage":[
["smd-digital-pole-streamer-p6","SMD Digital Pole Streamer Screen — Outdoor P6","Outdoor digital pole streamer screen named as Outdoor-P6.","Outdoor-P6",408],
["outdoor-p4-led-module","Outdoor P4.0 High-Refresh LED Display Module","Outdoor P4.0 high-refresh-rate LED display module named in the profile.","Outdoor P4.0",411],
["p3-outdoor-smd-screen","P3 Outdoor SMD Screen","P3 outdoor SMD screen listed; further specifications are not provided.","P3",408],
["led-smd-screens-gtp","LED & SMD Display Screens","LED/SMD screens listed in the signage section.","",411]],
"it-communications":[
["telephone-exchange","Telephone Exchange / PABX","Telephone exchanges and PABX systems referenced in the introduction and historical projects.","",192],
["fax-machine","Facsimile / Fax Machine","Facsimile equipment appears in broad product list and equipment imagery.","",205],
["audio-conference-system","Audio Conference System","Audio conference and sound equipment mentioned in product categories and historical projects.","",206],
["computer-laptop-it","Laptops & IT Equipment","Laptops and IT equipment listed as a broad group-level category.","",203],
["networking-equipment","Networking Equipment","Networking referenced in project descriptions; models and current supply are not stated.","",204],
["walkie-talkie","Walkie-Talkie / Two-Way Radio","Walkie-talkies mentioned in a historical project equipment list; model details unavailable."],
["telecommunication-systems","Telecommunication Systems","Broad telecommunication systems category listed in company introduction."]],
"power-backup":[
["pure-sine-wave-ups","Pure Sine Wave UPS","Pure sine-wave UPS equipment appears in the product line; ratings and model mapping are unspecified.","",193],
["maintenance-free-battery","Maintenance-Free Battery","Maintenance-free batteries are listed in power equipment sections.","",194],
["generator","Generator","Generators named among power-source equipment categories.","",195],
["power-source-system","Power Source System","Power source systems listed; configuration is not described."],
["ups-6kva-reference","6 kVA UPS Reference","Historical project description mentions a 6 kVA UPS; this is a project reference, not a current model.","6 kVA"]],
"smart-lockers":[["techno-smart-lockers","Techno Smart Lockers","Secure storage lockers described with web application, integrations and reporting. Explicitly attributed to TECHNOVATION.","",243]],
"solar-products":[["solar-panels","Solar Panels","Solar panels shown in Techno Solar section.","",392],["solar-ups","Solar UPS (Pure Sine Wave)","Solar UPS listed in Techno Solar section."],["solar-charge-cart","Solar Charge Cart","Solar charge cart listed in Techno Solar section."],["solar-maintenance-free-battery","Solar Maintenance-Free Battery","Maintenance-free batteries listed alongside solar products."],["dc-home-solution","DC Home Solution","DC home-solution category listed in Techno Solar section."],["dc-fan","DC Fan","DC fan listed among solar-related products."],["dc-lights","DC Lights","DC lights listed among solar-related products."],["solar-street-light","Solar Street Light","Street light listed in solar product section."],["solar-water-pump","Solar Water Pump","Solar water pump listed in Techno Solar section."],["solar-accessories","Solar System Accessories","DC/AC breakers, arrester, ducting/piping, solar cables and DB boxes listed."],["solar-panel-mounting-structures","Solar Panel Structures & Stands","Solar panel structures/stands mentioned in factory text and shown in Techno Solar imagery.","",392]],
"cnc-fabrication":[["wallers-cnc-laser-cutting","Wallers CNC Laser Cutting Service","Precision cutting service is described under Wallers. This is a service, not an ESSCOM product.","Wallers",389]],
"physical-security":[["automatic-sliding-gates","Automatic / Motorized Sliding Gates","Automatic and motorized sliding gates mentioned in factory capability description.","",558],["hydraulic-gates","Hydraulic Gates","Hydraulic gates mentioned in factory capability description."],["road-blockers","Road Blockers","Road blockers described among factory-manufactured security equipment.","",576],["turnstile-gates","Turnstile Gates","Turnstile gates mentioned in factory capability and imagery.","",523],["access-control-gates","Access Control Gates","Access-control gates listed in factory description; details unspecified."],["ticket-dispensers-steel","Ticket Dispensers","Ticket dispensers listed among factory steel products, separate from ESS-Queue unless confirmed."],["steel-cabinets-racks","Steel Cabinets, Racks & Almirahs","Factory description names steel furniture including cabinets, racks and almirahs."],["automatic-doors-shutters","Automatic Doors & Shutters","Doors and shutters visible in factory/fabrication imagery; product scope and ownership unclear."],["parking-barriers-bollards","Parking Barriers & Bollards","Barrier and bollard equipment appears in fabrication imagery; range requires confirmation."]],
};
const pages:Record<string,number[]>={"biometric-access-control":[12,13,14,15,16],"office-presentation":[4,12],"pos-retail":[19],"queue-management":[20,21,30,31],"cctv-surveillance":[22,23,24],"digital-signage":[28,29],"it-communications":[4,10,11,12],"power-backup":[12,25],"smart-lockers":[18],"solar-products":[25,27],"cnc-fabrication":[26,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46],"physical-security":[5,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46]};
const defaultImage:Record<string,number>={"biometric-access-control":208,"pos-retail":252,"queue-management":332,"cctv-surveillance":365,"digital-signage":408,"smart-lockers":243};
const mediaRecords=mediaData as {id:number;category:string;originalName:string;originalWidth:number;originalHeight:number;outputs:{src:string;width:number;height:number}[]}[];
function mediaFor(id:number|undefined,name:string):MediaAsset[]{if(!id)return[];const m=mediaRecords.find(x=>x.id===id);if(!m)return[];const largest=m.outputs[m.outputs.length-1];return [{id:"profile-"+String(id).padStart(4,"0"),sourceAssetId:"profile-"+String(id).padStart(4,"0"),src:largest.src,alt:name,width:m.originalWidth,height:m.originalHeight,approved:true,kind:"photograph",sources:m.outputs,caption:name,sourceReference:"MEDIA_INVENTORY.md · "+m.originalName,websitePlacement:"Product category/detail representative image"}]}
const refreshedMedia:Record<string,{file:string;width:number;height:number;alt:string}[]>={
  "fingerprint-attendance-terminals":[{file:"fingerprint-attendance-terminal.jpg",width:2414,height:1728,alt:"Fingerprint attendance terminal with keypad and display."}],
  "facial-attendance-terminals":[{file:"facial-fingerprint-attendance-terminal.jpg",width:2420,height:1760,alt:"Biometric attendance terminal with facial and fingerprint readers."}],
  "rfid-attendance-readers-cards":[{file:"rfid-attendance-reader.jpg",width:2400,height:1792,alt:"RFID reader."}],
  "biometric-access-control-system":[{file:"fingerprint-access-control-terminal.jpg",width:2400,height:1792,alt:"Fingerprint and keypad access-control reader."}],
  "magnetic-door-lock":[{file:"electromagnetic-door-lock.jpg",width:2400,height:1792,alt:"Electromagnetic door lock and armature plate."}],
  "electric-bolt-lock":[{file:"electric-bolt-lock.jpg",width:2404,height:1760,alt:"Electric bolt lock."}],
  "pos-terminal":[{file:"point-of-sale-terminal.jpg",width:2432,height:1748,alt:"Touchscreen point-of-sale terminal."}],
  "electronic-cash-register":[{file:"electronic-cash-register.jpg",width:2472,height:1728,alt:"Electronic cash register."}],
  "laser-barcode-scanner":[{file:"handheld-barcode-scanner.jpg",width:2204,height:1920,alt:"Handheld barcode scanner."}],
  "pos-touch-system":[{file:"pos-workstation-and-scanner.jpg",width:2348,height:1824,alt:"POS workstation with touchscreen, receipt printer, cash drawer and barcode scanner."}],
  "pos-cash-drawer":[{file:"pos-cash-drawer.jpg",width:2578,height:1632,alt:"POS cash drawer."}],
  "thermal-receipt-printer":[{file:"thermal-receipt-printer.jpg",width:2396,height:1792,alt:"Thermal receipt printer."}],
  "outdoor-speed-dome-camera":[{file:"wall-mounted-ptz-camera.jpg",width:2400,height:1792,alt:"Outdoor PTZ dome surveillance camera on a wall bracket."},{file:"ptz-dome-camera.jpg",width:2254,height:1856,alt:"PTZ dome surveillance camera."}],
  "es-300p-dome-camera":[{file:"surveillance-dome-camera.jpg",width:2296,height:1824,alt:"Dome surveillance camera."}],
  "es-900p-weatherproof-camera":[{file:"weatherproof-surveillance-camera.jpg",width:2688,height:1596,alt:"Weatherproof bullet surveillance camera with infrared LEDs."}],
  "video-recording-system":[{file:"cctv-digital-video-recorder.jpg",width:2692,height:1568,alt:"Digital video recorder for CCTV."}],
  "gsm-panic-alarm":[{file:"security-alarm-panel.jpg",width:2528,height:1690,alt:"Security alarm control panel with sensors, siren and remotes."}],
  "fax-machine":[{file:"fax-machine.jpg",width:2374,height:1792,alt:"Fax machine."}],
  "audio-conference-system":[{file:"conference-speakerphone.jpg",width:2330,height:1792,alt:"Conference speakerphone."}],
  "computer-laptop-it":[{file:"business-laptop.jpg",width:2364,height:1824,alt:"Laptop computer."}],
  "telephone-exchange":[{file:"pabx-phone-system.jpg",width:2440,height:1728,alt:"PABX telephone exchange with desk phone."}],
  "techno-smart-lockers":[{file:"smart-locker-parcel-collection.jpg",width:2400,height:1792,alt:"Person collecting a parcel from a smart locker."}],
  "multimedia-projector":[{file:"multimedia-projector.jpeg",width:2356,height:1664,alt:"Multimedia projector."}],
  "projector-screens":[{file:"portable-projector-screen.jpeg",width:2176,height:1822,alt:"Tripod-mounted projection screen."}],
  "paper-shredder":[{file:"office-paper-shredder.jpeg",width:2176,height:1912,alt:"Paper shredder."}],
  "fire-alarm-system":[{file:"fire-alarm-system.jpeg",width:2240,height:1774,alt:"Fire alarm control panel, detectors, call points and sounders."}],
  "queue-ticket-kiosk":[{file:"queue-ticket-kiosk.jpeg",width:2218,height:1792,alt:"Queue ticket kiosk."}],
  "queue-counter-display":[{file:"queue-counter-display.jpeg",width:3180,height:1216,alt:"Queue counter display showing a ticket number."}],
  "queue-operator-keypad":[{file:"queue-operator-keypad.jpeg",width:2368,height:1706,alt:"Queue operator keypad with number display."}],
  "led-smd-screens-gtp":[{file:"led-display-panels.jpeg",width:2560,height:1588,alt:"Modular LED display panels."},{file:"digital-signage-display.jpeg",width:1840,height:2176,alt:"Outdoor digital signage display."}],
  "maintenance-free-battery":[{file:"sealed-maintenance-free-battery.jpeg",width:2304,height:1764,alt:"Sealed maintenance-free battery."}],
  "generator":[{file:"generator-product.jpeg",width:2224,height:1792,alt:"Generator."}],
  "solar-panels":[{file:"solar-panel.jpeg",width:2176,height:1844,alt:"Solar panel array."}],
  "parking-barriers-bollards":[{file:"parking-barrier.jpeg",width:2162,height:1856,alt:"Motorized parking barrier arm."}],
  "road-blockers":[{file:"road-blocker.jpeg",width:2688,height:1534,alt:"Road blocker."}],
  "turnstile-gates":[{file:"pedestrian-turnstile.jpeg",width:2112,height:1884,alt:"Pedestrian turnstile gate."}],
};
/** Matches scripts/prepare-catalog-refresh-media.mjs, which writes `<name>-<width>.webp` beside each original. */
const catalogRefreshWidths=[480,960,1600];
function refreshedSources(asset:{file:string;width:number;height:number}){const base=asset.file.replace(/\.(jpe?g|png)$/i,"");return catalogRefreshWidths.filter(w=>w<=asset.width).map(w=>({src:`/images/catalog-refresh/${base}-${w}.webp`,width:w,height:Math.round(w*asset.height/asset.width)}));}
function refreshedImages(slug:string):MediaAsset[]{return (refreshedMedia[slug]??[]).map((asset,index)=>({id:`refresh-${slug}-${index+1}`,sourceAssetId:`client-upload-${asset.file}`,src:`/images/catalog-refresh/${asset.file}`,sources:refreshedSources(asset),alt:asset.alt,width:asset.width,height:asset.height,approved:true,kind:"photograph",caption:asset.alt,sourceReference:"Client-provided image upload · "+asset.file,websitePlacement:"Product card and detail gallery"}));}
const products:Product[]=[];
for(const [categoryId,records] of Object.entries(seeds)) for(const [slug,name,,model,imageId] of records){
  const cat=getProductCategory(categoryId)!;
  const content=productContent[slug];
  const refreshed=refreshedImages(slug);
  products.push({
    id:slug,slug,name,categoryId,
    description:content?.summary??cat.description,
    overview:content?.overview??cat.description,
    benefits:content?.benefits??[],
    audience:content?.audience??"",
    ...(model?{model}:{}),
    keywords:[cat.title,cat.shortTitle],
    images:refreshed.length?refreshed:mediaFor(imageId??defaultImage[categoryId],name),
    specifications:content?.specs??[],
    relatedProductIds:[],
    // A product without its own wording is never published.
    published:!!content,
    verificationStatus:"profile-reference",
    divisionAttribution:cat.attribution==="esscom-confirmed"?"esscom-solutions":cat.attribution==="other-division"?"other-division":"unconfirmed",
    sourcePages:pages[categoryId],
    sourceReference:"Company profile, pages "+pages[categoryId].join(", "),
  });
}
export { products };
/** Images which visibly depict a different kind of item are not used as product photos. */
export const mismatchedProductImages:Record<string,string>={
  "hr-management-software":"The assigned photograph shows an attendance terminal, not software.",
  "walk-through-gate":"The assigned photograph shows an RFID reader, not a walk-through gate.",
  "gsm-panic-alarm":"The assigned photograph shows an RFID reader, not a panic alarm.",
  "tf-150-portable-terminal":"The assigned photograph is a desktop attendance terminal and does not show a portable unit.",
  "electric-cosey-lock":"The assigned photograph shows a bolt lock; this lock type is not identified.",
  "digital-exit-button":"The assigned photograph shows a bolt lock, not an exit button.",
  "thermal-receipt-printer":"The assigned photograph shows a POS register, not a printer.",
  "dot-matrix-printer":"The assigned photograph shows a POS register, not a printer.",
  "pos-paper-rolls":"The assigned photograph shows a POS register, not paper rolls.",
  "label-printing-scale":"The assigned photograph shows a POS register, not a scale.",
  "pos-software":"The assigned photograph shows a POS register, not software.",
  "camera-lenses-brackets":"The assigned photograph shows a camera, not lenses or brackets.",
};
export function productImageExclusion(p:Product):string|undefined{
  const image=p.images.find(x=>x.approved);
  if(!image)return "No approved, relevant image is assigned.";
  if(!image.id?.startsWith("refresh-")&&mismatchedProductImages[p.id])return mismatchedProductImages[p.id];
  if(Math.max(image.width,image.height)<128)return "The source image is too small for a clear product card or detail image.";
  return undefined;
}
for(const product of products) if(productImageExclusion(product)) product.published=false;
export function selectPublishedProducts(records:Product[]){return records.filter(p=>p.published&&(p.verificationStatus==="profile-reference"||p.verificationStatus==="approved")&&!!getProductCategory(p.categoryId)&&!productImageExclusion(p)).map(p=>({...p,images:p.images.filter(x=>x.approved)}));}
export const publishedProducts=selectPublishedProducts(products);
export const productHref=(slug:string)=>"/products/"+slug+"/";
export const getProduct=(slug:string)=>publishedProducts.find(p=>p.slug===slug);
export function relatedProducts(product:Product,candidates=publishedProducts){return candidates.filter(p=>p.id!==product.id&&(product.relatedProductIds.includes(p.id)||p.categoryId===product.categoryId)).slice(0,3);}
const visuals:Record<string,EquipmentVisual>={"biometric-access-control":"biometric","office-presentation":"pos","pos-retail":"pos","queue-management":"queue","cctv-surveillance":"camera","digital-signage":"display","it-communications":"pos","power-backup":"display","smart-lockers":"rfid","solar-products":"display","cnc-fabrication":"camera","physical-security":"rfid"};
/** Cards are sent to the browser, so they carry only what is needed to draw the picture. */
function cardImage(image?:MediaAsset):MediaAsset|undefined{return image&&{src:image.src,alt:image.alt,width:image.width,height:image.height,approved:image.approved,kind:image.kind,sources:image.sources};}
export function toProductCard(p:Product):CatalogItem{const c=getProductCategory(p.categoryId)!;return{id:p.id,name:p.name,description:p.description,categoryId:c.id,category:c.shortTitle,keywords:p.keywords,model:p.model,visual:visuals[c.id],image:cardImage(p.images[0]),kind:"product",href:productHref(p.slug),quoteHref:enquiryHref({product:p.name}),specs:p.specifications.map(({label,value})=>({label,value}))};}
export const catalogItems=publishedProducts.map(toProductCard);
/** Categories with nothing public are never rendered, linked or listed in the sitemap. */
export const publicCategories=productCategories.filter(category=>publishedProducts.some(product=>product.categoryId===category.id));
/** Prefer a high-resolution upload, then the brochure picture, then any approved product picture. */
export function categoryImage(categoryId:string):MediaAsset|undefined{
  const images=publishedProducts.filter(product=>product.categoryId===categoryId).map(product=>product.images[0]);
  return images.find(image=>image.sourceAssetId?.startsWith("client-upload-"))??getApprovedMedia(categoryMedia[categoryId])??images[0];
}
export const hiddenCategories=productCategories.filter(category=>!publicCategories.includes(category));
/** Public products whose photo shows a similar but different item. Listed in OWNER_INPUT_NEEDED.md; never featured on the homepage. */
const photoNeedsReplacing=new Set(["automatic-sliding-gates","networking-equipment","cctv-monitoring-equipment","desktop-thermal-transfer-printer","omnidirectional-barcode-scanner"]);
export const featuredCatalogItems=publicCategories.map(category=>catalogItems.find(item=>item.categoryId===category.id&&item.image&&!photoNeedsReplacing.has(item.id))).filter((item):item is CatalogItem=>!!item).slice(0,6);
export const productCountByCategory=productCategories.map(category=>({category,count:publishedProducts.filter(p=>p.categoryId===category.id).length}));
