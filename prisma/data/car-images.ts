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
  // BMW
  "bmw-x1-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/BMW_X1_xDrive20i_%28U11%29_front.jpg/1280px-BMW_X1_xDrive20i_%28U11%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-3-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/2020_BMW_330i_xDrive_in_Mineral_White%2C_Front_Right%2C_07-19-2022.jpg/1280px-2020_BMW_330i_xDrive_in_Mineral_White%2C_Front_Right%2C_07-19-2022.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x3-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/BMW_G45_X3_M50_DSC_7047.jpg/1280px-BMW_G45_X3_M50_DSC_7047.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-5-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/BMW_5-Series_%28G60%29_530i_xDrive_%282024%29_%2853799155730%29.jpg/1280px-BMW_5-Series_%28G60%29_530i_xDrive_%282024%29_%2853799155730%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "bmw-series-4-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/BMW_420i_Cabriolet_M_Sport_%28G23%29_front.jpg/1280px-BMW_420i_Cabriolet_M_Sport_%28G23%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x4-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/2024_BMW_X4_xDrive30i_M-Sport_front.jpg/1280px-2024_BMW_X4_xDrive30i_M-Sport_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-z4-roadster-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/BMW_Z4_M40i_%28G29%29_front.jpg/1280px-BMW_Z4_M40i_%28G29%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-ix3-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/BMW_iX3_M_Sport_%28G08%29_front.jpg/1280px-BMW_iX3_M_Sport_%28G08%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-i4-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/BMW_i4_eDrive40_M_Sport_%28G26%29_front.jpg/1280px-BMW_i4_eDrive40_M_Sport_%28G26%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x5-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/2020_BMW_X5_G05_xDrive30d_M_Sport%2C_front_right%2C_06-30-2024.jpg/1280px-2020_BMW_X5_G05_xDrive30d_M_Sport%2C_front_right%2C_06-30-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x6-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/BMW_X6_xDrive35d_%28G06%29_front.jpg/1280px-BMW_X6_xDrive35d_%28G06%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "bmw-series-7-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/BMW_G70_740i_sDrive_Design_Pure_Excellence_Oxide_Grey_Tanzanite_Blue_Metallic_Two-tone_%2811%29.jpg/1280px-BMW_G70_740i_sDrive_Design_Pure_Excellence_Oxide_Grey_Tanzanite_Blue_Metallic_Two-tone_%2811%29.jpg",
    imageCredit: "Ảnh: Damian B Oh / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-8-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/BMW_840d_xDrive_Gran_Coup%C3%A9_%28G16%2C_2021%29_%2852011627041%29.jpg/1280px-BMW_840d_xDrive_Gran_Coup%C3%A9_%28G16%2C_2021%29_%2852011627041%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "bmw-i7-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/BMW_i7_G70_M_Sport_2023_%281%29.jpg/1280px-BMW_i7_G70_M_Sport_2023_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x7-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2025_BMW_X7_xDrive40d_3.0_M-Sport_facelift_front.jpg/1280px-2025_BMW_X7_xDrive40d_3.0_M-Sport_facelift_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-xm-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/BMW_XM_%28G09%29_IMG_7778.jpg/1280px-BMW_XM_%28G09%29_IMG_7778.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  // VinFast
  "vinfast-vf8-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Newone_-_deep_ocean_VinFast_VF_8_005.jpg/1280px-Newone_-_deep_ocean_VinFast_VF_8_005.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-3-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/2025_VinFast_VF_3%2C_front_left.jpg/1280px-2025_VinFast_VF_3%2C_front_left.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/2024_VinFast_VF_5_%28Indonesia%29_front_view.jpg/1280px-2024_VinFast_VF_5_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-6-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/VinFast_VF_6_DSC_8468.jpg/1280px-VinFast_VF_6_DSC_8468.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-e34-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/2024_VinFast_VFe34%2C_06-14-2024.jpg/1280px-2024_VinFast_VFe34%2C_06-14-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-7-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/NewOne_-_Black_VinFast_VF_7_Plus_front.jpg/1280px-NewOne_-_Black_VinFast_VF_7_Plus_front.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-9-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/VinFast_VF_9%2C_front_view.jpg/1280px-VinFast_VF_9%2C_front_view.jpg",
    imageCredit: "Ảnh: Baoothersks / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-president-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Newone_-_Black_VinFast_President_05.jpg/1280px-Newone_-_Black_VinFast_President_05.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Mercedes-Benz
  "mercedes-benz-cla-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Mercedes-Benz_CLA-Klasse_Coup%C3%A9_%28C118%29_CLA_200_%282021%29_%2853326863713%29.jpg/1280px-Mercedes-Benz_CLA-Klasse_Coup%C3%A9_%28C118%29_CLA_200_%282021%29_%2853326863713%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "mercedes-benz-eqb-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Mercedes-Benz_EQB_250%2B_%28X243%29_front.jpg/1280px-Mercedes-Benz_EQB_250%2B_%28X243%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-glc-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Mercedes-Benz_GLC_220d_4MATIC_%28X254%29_front.jpg/1280px-Mercedes-Benz_GLC_220d_4MATIC_%28X254%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-e-class-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Mercedes-Benz_E_200_Edition_Exclusive_%28W214%29_front.jpg/1280px-Mercedes-Benz_E_200_Edition_Exclusive_%28W214%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "mercedes-benz-gla-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_front.jpg/1280px-Mercedes-AMG_GLA_45_S_4MATIC%2B_%28H247%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-eqe-suv-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Mercedes-Benz_EQE_350_4MATIC_SUV_Launch_Edition_%28X294%29_front.jpg/1280px-Mercedes-Benz_EQE_350_4MATIC_SUV_Launch_Edition_%28X294%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-gle-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853325763767%29.jpg/1280px-Mercedes-Benz_GLE-Klasse_%28V167%29_GLE_300_d_4MATIC_%282021%29_%2853325763767%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "mercedes-benz-eqs-suv-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Mercedes-Benz_EQS_450_4MATIC_SUV_%28X296%29_front.jpg/1280px-Mercedes-Benz_EQS_450_4MATIC_SUV_%28X296%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-eqs-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2022_Mercedes-Benz_EQS580_4Matic_in_Obsidian_Black_Metallic%2C_Front_Right%2C_09-06-2022.jpg/1280px-2022_Mercedes-Benz_EQS580_4Matic_in_Obsidian_Black_Metallic%2C_Front_Right%2C_09-06-2022.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-maybach-eqs-suv-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Mercedes-Maybach_EQS_680_SUV_%28X296%29_front.jpg/1280px-Mercedes-Maybach_EQS_680_SUV_%28X296%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-g-580-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Mercedes-Benz_G_580_with_EQ_Technology_Edition_1_%28W465%29_front.jpg/1280px-Mercedes-Benz_G_580_with_EQ_Technology_Edition_1_%28W465%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-s-class-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Mercedes-Maybach_S-Klasse_%28Z223%29_S_580_e_%282022%29_%2853331179872%29.jpg/1280px-Mercedes-Maybach_S-Klasse_%28Z223%29_S_580_e_%282022%29_%2853331179872%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "mercedes-benz-gls-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mercedes-Maybach_GLS_600_4MATIC_%28X167%29_front.jpg/1280px-Mercedes-Maybach_GLS_600_4MATIC_%28X167%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-amg-sl-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Mercedes-AMG_SL_63_4MATIC%2B_%28R232%29_front.jpg/1280px-Mercedes-AMG_SL_63_4MATIC%2B_%28R232%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Audi
  "audi-q2-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/2022_Audi_Q2_S_Line_35TFSI_-_1498cc_1.5_%28150PS%29_Petrol_-_Grey_-_07-2024%2C_Front.jpg/1280px-2022_Audi_Q2_S_Line_35TFSI_-_1498cc_1.5_%28150PS%29_Petrol_-_Grey_-_07-2024%2C_Front.jpg",
    imageCredit: "Ảnh: Harvey Bold / Wikimedia Commons, CC BY 4.0",
  },
  "audi-a4-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/2020_Audi_A4_S_Line_35_TDi_S-A_facelift_2.0_Front.jpg/1280px-2020_Audi_A4_S_Line_35_TDi_S-A_facelift_2.0_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-a5-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Audi_A5_TFSI_quattro_150kW_S_line_%28B10%29_front.jpg/1280px-Audi_A5_TFSI_quattro_150kW_S_line_%28B10%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "audi-q3-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/2020_Audi_Q3_S_Line_35_TFSi_MHEV_S-A_1.5_Front.jpg/1280px-2020_Audi_Q3_S_Line_35_TFSi_MHEV_S-A_1.5_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-a6-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/2019_Audi_A6_55_TFSI_Quattro_Progressiv_Quattro_S-Line_in_Daytona_Grey_Pearlescent%2C_Front_Left%2C_11-25-2022.jpg/1280px-2019_Audi_A6_55_TFSI_Quattro_Progressiv_Quattro_S-Line_in_Daytona_Grey_Pearlescent%2C_Front_Left%2C_11-25-2022.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Audi_Q5_Sportback_S_line_dynamic_edition_%283CA-FYDTPS%29_front.jpg/1280px-Audi_Q5_Sportback_S_line_dynamic_edition_%283CA-FYDTPS%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-a7-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Audi_A7_Sportback_55_TFSI_quattro_debut_package_%28AAA-F2DLZS%29_front.jpg/1280px-Audi_A7_Sportback_55_TFSI_quattro_debut_package_%28AAA-F2DLZS%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q6-e-tron-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Audi_Q6_e-tron_%282%29.jpg/1280px-Audi_Q6_e-tron_%282%29.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q8-e-tron-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Audi_Q8_e-tron_IAA_2023_1X7A0616.jpg/1280px-Audi_Q8_e-tron_IAA_2023_1X7A0616.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q7-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/2019_Audi_Q7_facelift_Front.jpg/1280px-2019_Audi_Q7_facelift_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-s6-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Audi_A6_e-tron_IMG_3090_%28cropped%29.jpg/1280px-Audi_A6_e-tron_IMG_3090_%28cropped%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-a8l-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Audi_A8_L_55_TFSI_Quattro_S_Line_Premium_D5_FL_Mythos_Black_Metallic_%2842%29.jpg/1280px-Audi_A8_L_55_TFSI_Quattro_S_Line_Premium_D5_FL_Mythos_Black_Metallic_%2842%29.jpg",
    imageCredit: "Ảnh: Damian B Oh / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-e-tron-gt-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Audi_RS_e-tron_GT_quattro_%28front_view%29.jpg/1280px-Audi_RS_e-tron_GT_quattro_%28front_view%29.jpg",
    imageCredit: "Ảnh: Nimda01 / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Hyundai
  "hyundai-stargazer-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/2022_Hyundai_Stargazer_Prime_%28Indonesia%29_front_view_01.jpg/1280px-2022_Hyundai_Stargazer_Prime_%28Indonesia%29_front_view_01.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-kona-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/2020_Hyundai_Kona_SEL%2C_Front_Left%2C_07-20-2021.jpg/1280px-2020_Hyundai_Kona_SEL%2C_Front_Left%2C_07-20-2021.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-custin-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Hyundai_Custin_1.5_T-GDI_Premium_Aurora_Blue_Pearl_-_front.jpg/1280px-Hyundai_Custin_1.5_T-GDI_Premium_Aurora_Blue_Pearl_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-tucson-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_%28NX4%29_1X7A0424.jpg/1280px-Hyundai_Tucson_%28NX4%29_1X7A0424.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-santa-fe-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Hyundai_Santa_Fe_MX5_1.6T_Calligraphy_HEV_Creamy_White_Pearl_-_front.jpg/1280px-Hyundai_Santa_Fe_MX5_1.6T_Calligraphy_HEV_Creamy_White_Pearl_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-ioniq-5-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Hyundai_Ioniq_5_IAA_2021_1X7A0189.jpg/1280px-Hyundai_Ioniq_5_IAA_2021_1X7A0189.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-palisade-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/2023_Hyundai_Palisade_Ultimate_Calligraphy_in_Typhoon_Silver%2C_front_right%2C_2024-03-31.jpg/1280px-2023_Hyundai_Palisade_Ultimate_Calligraphy_in_Typhoon_Silver%2C_front_right%2C_2024-03-31.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Kia
  "kia-carnival-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Kia_Carnival_KA4_1.6_SX%2B_Turbo_Hybrid_Ivory_Silver_-_front.jpg/1280px-Kia_Carnival_KA4_1.6_SX%2B_Turbo_Hybrid_Ivory_Silver_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-morning-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/2018_Kia_Picanto_X-Line_Front.jpg/1280px-2018_Kia_Picanto_X-Line_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-carens-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/2022_Kia_Carens_1.4_Premiere_%28Indonesia%29_front_view.jpg/1280px-2022_Kia_Carens_1.4_Premiere_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-sonet-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/2024_Kia_Sonet_Zenith_%28Colombia%29_front_view.png/1280px-2024_Kia_Sonet_Zenith_%28Colombia%29_front_view.png",
    imageCredit: "Ảnh: Autosdeprimera / Wikimedia Commons, CC BY 3.0",
  },
  "kia-k5-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/2021_Kia_K5_GT-Line%2C_front_left%2C_09-09-2023.jpg/1280px-2021_Kia_K5_GT-Line%2C_front_left%2C_09-09-2023.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-sportage-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Kia_Sportage_Plug-in-Hybrid_%28NQ5%29_IAA_2021_1X7A0113.jpg/1280px-Kia_Sportage_Plug-in-Hybrid_%28NQ5%29_IAA_2021_1X7A0113.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-sorento-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/2024_Kia_Sorento_X-Line_SX_Prestige_%28facelift%29%2C_front_12.20.24.jpg/1280px-2024_Kia_Sorento_X-Line_SX_Prestige_%28facelift%29%2C_front_12.20.24.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Honda
  "honda-hr-v-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Honda_HR-V_RV4_1.5_RS_e-HEV_Sand_Khaki_Pearl_-_front.jpg/1280px-Honda_HR-V_RV4_1.5_RS_e-HEV_Sand_Khaki_Pearl_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-cr-v-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Honda_CR-V_2.0_RS_e-HEV_2024_%281%29.jpg/1280px-Honda_CR-V_2.0_RS_e-HEV_2024_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-civic-type-r-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Honda_CIVIC_TYPE_R_%28FL5%29_front.jpg/1280px-Honda_CIVIC_TYPE_R_%28FL5%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Ford
  "ford-ecosport-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Changan-Ford_EcoSport_Titanium_front_8.12.18.jpg/1280px-Changan-Ford_EcoSport_Titanium_front_8.12.18.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-territory-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/2022_Ford_Territory_1.5_GTDi_Titanium_%28Chile%29_front_view.jpg/1280px-2022_Ford_Territory_1.5_GTDi_Titanium_%28Chile%29_front_view.jpg",
    imageCredit: "Ảnh: RL GNZLZ / Wikimedia Commons, CC BY-SA 2.0",
  },
  "ford-ranger-raptor-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Ford_Ranger_Raptor_%28P703%29_1X7A6776.jpg/1280px-Ford_Ranger_Raptor_%28P703%29_1X7A6776.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-mustang-mach-e-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Ford_Mustang_Mach-E_GT_IAA_2021_1X7A0176.jpg/1280px-Ford_Mustang_Mach-E_GT_IAA_2021_1X7A0176.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Mazda
  "mazda-mazda2-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/2025_Mazda_MAZDA2_G15_Evolve_front.jpg/1280px-2025_Mazda_MAZDA2_G15_Evolve_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-mx-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Mazda_MX-5_RF_%282017%29_%2852181859238%29.jpg/1280px-Mazda_MX-5_RF_%282017%29_%2852181859238%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "mazda-cx-60-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Mazda_CX-60_PHEV_Automesse_Ludwigsburg_2022_1X7A5890.jpg/1280px-Mazda_CX-60_PHEV_Automesse_Ludwigsburg_2022_1X7A5890.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/2024_Mazda_CX-90%2C_front_1.18.23.jpg/1280px-2024_Mazda_CX-90%2C_front_1.18.23.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Mitsubishi
  "mitsubishi-xforce-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/2024_Mitsubishi_Xforce_Ultimate_%28front%29.jpg/1280px-2024_Mitsubishi_Xforce_Ultimate_%28front%29.jpg",
    imageCredit: "Ảnh: Alex Neman / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Volkswagen
  "volkswagen-virtus-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Volkswagen_Virtus_Topline_front_20230520.jpg/1280px-2023_Volkswagen_Virtus_Topline_front_20230520.jpg",
    imageCredit: "Ảnh: Dairokkan9 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-t-cross-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Volkswagen_T-Cross_%282023%29_1X7A2499.jpg/1280px-Volkswagen_T-Cross_%282023%29_1X7A2499.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-golf-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Volkswagen_Golf_VIII_GTI_Clubsport_45_IMG_4884.jpg/1280px-Volkswagen_Golf_VIII_GTI_Clubsport_45_IMG_4884.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-golf-r-performance-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Volkswagen_Golf_VIII_R_333_Limited_Edition_IMG_9486.jpg/1280px-Volkswagen_Golf_VIII_R_333_Limited_Edition_IMG_9486.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-teramont-x-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/88/Volkswagen_Teramont_X_2023MY%2C_front.jpg.webp",
    imageCredit: "Ảnh: Nortoncc1 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-touareg-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Volkswagen_Touareg_2.0_TSI_4MOTION_%282021%29_%2853507420338%29.jpg/1280px-Volkswagen_Touareg_2.0_TSI_4MOTION_%282021%29_%2853507420338%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "volkswagen-viloran-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/2020_SAIC-Volkswagen_Viloran_330TSI_%28front%29.jpg/1280px-2020_SAIC-Volkswagen_Viloran_330TSI_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-teramont-president-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/VW_Teramont_R-Line%2C_Almaty_%28P1180145%29.jpg/1280px-VW_Teramont_R-Line%2C_Almaty_%28P1180145%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  // BYD
  "byd-dolphin-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BYD_Dolphin_IAA_2023_1X7A0634.jpg/1280px-BYD_Dolphin_IAA_2023_1X7A0634.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-m6-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/2024_BYD_M6_%28front%29.jpg/1280px-2024_BYD_M6_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-han-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/BYD_Han_EV_front_quarter.jpg/1280px-BYD_Han_EV_front_quarter.jpg",
    imageCredit: "Ảnh: bfishadow / Wikimedia Commons, CC BY 2.0",
  },
  // Porsche
  "porsche-macan-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Porsche_Macan_GTS_%282022%29_%2853323149275%29.jpg/1280px-Porsche_Macan_GTS_%282022%29_%2853323149275%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "porsche-macan-ev-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/2025_Porsche_Macan_Turbo_%28United_States%29_front_view.jpg/1280px-2025_Porsche_Macan_Turbo_%28United_States%29_front_view.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "porsche-taycan-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Porsche_Taycan_Turbo_GT_%2853877763941%29.jpg/1280px-Porsche_Taycan_Turbo_GT_%2853877763941%29.jpg",
    imageCredit: "Ảnh: David Merrett / Wikimedia Commons, CC BY 2.0",
  },
  // Lexus
  "lexus-es-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/LEXUS_ES_300h%28XZ10%29_China_%2821%29.jpg/1280px-LEXUS_ES_300h%28XZ10%29_China_%2821%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-nx-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Lexus_NX_350h_F_SPORT_2WD_%286AA-AAZH20-AWXLB%28F%29%29_front.jpg/1280px-Lexus_NX_350h_F_SPORT_2WD_%286AA-AAZH20-AWXLB%28F%29%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lx-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Lexus_LX_600_%282024%29_%2853626699069%29.jpg/1280px-Lexus_LX_600_%282024%29_%2853626699069%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  // Volvo
  "volvo-v60-cross-country-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/2023_Volvo_V60_Cross_Country_B5_Plus%2C_front_left%2C_02-06-2023.jpg/1280px-2023_Volvo_V60_Cross_Country_B5_Plus%2C_front_left%2C_02-06-2023.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-xc60-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Volvo_XC60_RECHARGE_Plug-in_Hybrid_T6_AWD_Inscription_Expression_%285LA-UB420XCP2%29_front.jpg/1280px-Volvo_XC60_RECHARGE_Plug-in_Hybrid_T6_AWD_Inscription_Expression_%285LA-UB420XCP2%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-xc90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Volvo_XC90_B5_AWD_%282022%29_%2853332917927%29.jpg/1280px-Volvo_XC90_B5_AWD_%282022%29_%2853332917927%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "volvo-ex90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/2023_Volvo_EX90_%28China%29_front_view.png/1280px-2023_Volvo_EX90_%28China%29_front_view.png",
    imageCredit: "Ảnh: Autosdeprimera / Wikimedia Commons, CC BY 3.0",
  },
};
