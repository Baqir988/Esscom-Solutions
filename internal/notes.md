# Internal catalogue notes

Not part of the website. Nothing in this folder is routed, linked or published.

## Camera model numbers without a product

The company profile lists **ES-0015**, **ES-0018** and **ES-0014** near the CCTV section (pages 22–24) but does not say which camera each number belongs to. They were removed from the public catalogue. To publish one, confirm the camera type and at least a short description, then add it to `src/data/products.ts` and `src/data/product-content.ts`.

## Solar load-example appliances

Television, air conditioner, microwave oven, electric motor, water heater, refrigerator and washing machine appear in the profile only as example loads for a solar system. They are not products. They are now presets in the solar load calculator (`src/data/appliance-presets.ts`).

## Specification lines that could not be published

| Product | Source wording | Problem |
| --- | --- | --- |
| Laser Barcode Scanner | Visible laser diode 650 nm ±10 nm | Appears beside another model; unclear which scanner it describes |
| Wired Barcode Scanner | Scan distance 10–700 mm; scanning speed 60 | No unit given for the speed |
| Thermal Receipt Printer | 58 mm / 80 mm paper; 70 mm/s / 250 mm/s | Describes two different printers |
| LED & SMD Display Screens | "GTP" | Meaning unknown |
