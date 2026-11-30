// Photos for listings, keyed by car slug (see docs/ANTIGRAVITY_BRIEF.md, task A18).
// Kept apart from cars-vn.ts because that file is regenerated from the price list.
//
// Every entry needs a credit, and the photo must show THIS model (right generation). Allowed sources:
//   - Unsplash / Pexels (free licence): credit "Ảnh: <tác giả> / Unsplash"
//   - Wikimedia Commons CC BY / CC BY-SA / CC0: credit "Ảnh: <tác giả> / Wikimedia Commons, CC BY-SA 4.0"
// Not allowed: manufacturer press photos, dealer sites, news sites, Google Images.
// `npm test` fails if a slug does not exist or a credit is missing.

export type CarImage = { imageUrl: string; imageCredit: string };

export const CAR_IMAGES: Record<string, CarImage> = {
  // Toyota
  "toyota-wigo-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/2023_Toyota_Agya_1.2_G_with_TCO_GR_Parts_Aero_Package_%28Indonesia%29_front_view.jpg/1280px-2023_Toyota_Agya_1.2_G_with_TCO_GR_Parts_Aero_Package_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-raize-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/2021_Toyota_Raize_1.0T_GR_Sport_%28Indonesia%29_front_view.jpg/1280px-2021_Toyota_Raize_1.0T_GR_Sport_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-vios-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/2022_Toyota_Yaris_ATIV_1.2_Premium_Luxury.jpg/1280px-2022_Toyota_Yaris_ATIV_1.2_Premium_Luxury.jpg",
    imageCredit: "Ảnh: JasperVanHelpe / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-avanza-premio-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2021_Toyota_Avanza_1.5_G_Toyota_Safety_Sense_%28Indonesia%29_front_view_01.jpg/1280px-2021_Toyota_Avanza_1.5_G_Toyota_Safety_Sense_%28Indonesia%29_front_view_01.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-veloz-cross-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/2021_Toyota_Veloz_%28W100%29_1.5_%28front%29%2C_Ngawi-Kertosono_Toll_Road_Rest_Area%2C_Madiun.jpg/1280px-2021_Toyota_Veloz_%28W100%29_1.5_%28front%29%2C_Ngawi-Kertosono_Toll_Road_Rest_Area%2C_Madiun.jpg",
    imageCredit: "Ảnh: Alex Neman / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-yaris-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/2020_Toyota_Yaris_1.5_G_01.jpg/1280px-2020_Toyota_Yaris_1.5_G_01.jpg",
    imageCredit: "Ảnh: Bindydad123 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-yaris-cross-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Toyota_Yaris_Cross_%28AC200%29_1.5_S_HEV_2023_%281%29.jpg/1280px-Toyota_Yaris_Cross_%28AC200%29_1.5_S_HEV_2023_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-corolla-cross-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/2024_Toyota_Corolla_Cross_1.8_V_HEV_in_Platinum_White_Pearl%2C_front_left%2C_05-31-2024.jpg/1280px-2024_Toyota_Corolla_Cross_1.8_V_HEV_in_Platinum_White_Pearl%2C_front_left%2C_05-31-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-corolla-altis-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Toyota_Corolla_Altis_Front_27082022.jpg/1280px-Toyota_Corolla_Altis_Front_27082022.jpg",
    imageCredit: "Ảnh: Poramin / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-innova-cross-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/2022_Toyota_Kijang_Innova_Zenix_V_%28Indonesia%29_front_view.jpg/1280px-2022_Toyota_Kijang_Innova_Zenix_V_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-fortuner-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Toyota_Fortuner_4x4_Legender_%28LTD%29_2022.jpg/1280px-Toyota_Fortuner_4x4_Legender_%28LTD%29_2022.jpg",
    imageCredit: "Ảnh: Captainmorlypogi1959 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-camry-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/2025_Toyota_Camry_Hybrid_SE_Upgrade_AWD_in_Midnight_Black_Metallic%2C_front_right%2C_2024-11-06.jpg/1280px-2025_Toyota_Camry_Hybrid_SE_Upgrade_AWD_in_Midnight_Black_Metallic%2C_front_right%2C_2024-11-06.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-land-cruiser-prado-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2025_Toyota_Land_Cruiser_Prado_250_2.4_Turbo_in_White_Pearl_Mica%2C_front_left.jpg/1280px-2025_Toyota_Land_Cruiser_Prado_250_2.4_Turbo_in_White_Pearl_Mica%2C_front_left.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-alphard-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/2024_Toyota_Alphard_2.5_HEV%2C_front_left%2C_05-24-2024.jpg/1280px-2024_Toyota_Alphard_2.5_HEV%2C_front_left%2C_05-24-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-land-cruiser-lc300-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/2021_Toyota_Land_Cruiser_300_3.4_ZX_%28Colombia%29_front_view_03.png/1280px-2021_Toyota_Land_Cruiser_300_3.4_ZX_%28Colombia%29_front_view_03.png",
    imageCredit: "Ảnh: Autosdeprimera / Wikimedia Commons, CC BY 3.0",
  },
};
