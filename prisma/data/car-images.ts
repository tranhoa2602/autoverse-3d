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
  "volkswagen-touareg-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Volkswagen_Touareg_2.0_TSI_4MOTION_%282021%29_%2853507420338%29.jpg/1280px-Volkswagen_Touareg_2.0_TSI_4MOTION_%282021%29_%2853507420338%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "volkswagen-viloran-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/2020_SAIC-Volkswagen_Viloran_330TSI_%28front%29.jpg/1280px-2020_SAIC-Volkswagen_Viloran_330TSI_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-teramont-2024": {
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
  // Land Rover
  "land-rover-range-rover-evoque-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Land_Rover_RANGE_ROVER_EVOQUE_DYNAMIC_HSE_PHEV_%28L551%29_front.jpg/1280px-Land_Rover_RANGE_ROVER_EVOQUE_DYNAMIC_HSE_PHEV_%28L551%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-range-rover-velar-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/2020_Range_Rover_Velar_P250_S_R-Dynamic_front.jpg/1280px-2020_Range_Rover_Velar_P250_S_R-Dynamic_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-range-rover-sport-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Range_Rover_Sport_SV_Edition_One_L461_Carbon_Bronze_Matte_%2831%29.jpg/1280px-Range_Rover_Sport_SV_Edition_One_L461_Carbon_Bronze_Matte_%2831%29.jpg",
    imageCredit: "Ảnh: Damian B Oh / Wikimedia Commons, CC BY 4.0",
  },
  // MINI
  "mini-aceman-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/BMW_MINI_ACEMAN_SE_%28J05%29_front.jpg/1280px-BMW_MINI_ACEMAN_SE_%28J05%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-3-door-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Mini_Hatch_%28F66%29_John_Cooper_Works_DSC_9313.jpg/1280px-Mini_Hatch_%28F66%29_John_Cooper_Works_DSC_9313.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-jcw-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/2017_Mini_Countryman_F60_John_Cooper_Works_%281%29.jpg/1280px-2017_Mini_Countryman_F60_John_Cooper_Works_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-countryman-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Mini_Countryman_%28U25%29_John_Cooper_Works_IMG_0034.jpg/1280px-Mini_Countryman_%28U25%29_John_Cooper_Works_IMG_0034.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Subaru
  "subaru-crosstrek-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Subaru_Crosstrek_5AA-GUE%2C_front_perspective_view.jpg/1280px-Subaru_Crosstrek_5AA-GUE%2C_front_perspective_view.jpg",
    imageCredit: "Ảnh: Raum 7597 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-br-z-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Subaru_BRZ_S_%283BA-ZD8%29_front.jpg/1280px-Subaru_BRZ_S_%283BA-ZD8%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-wrx-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/2022_Subaru_WRX%2C_front_right%2C_06-19-2023.jpg/1280px-2022_Subaru_WRX%2C_front_right%2C_06-19-2023.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-outback-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/2023_Subaru_Outback_Premium%2C_front_right%2C_09-09-2023.jpg/1280px-2023_Subaru_Outback_Premium%2C_front_right%2C_09-09-2023.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Suzuki
  "suzuki-xl7-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Front-right_view_of_Suzuki_XL7_during_GIIAS_2026_in_Bandung_20260911_165455.jpg/1280px-Front-right_view_of_Suzuki_XL7_during_GIIAS_2026_in_Bandung_20260911_165455.jpg",
    imageCredit: "Ảnh: M Raisfath / Wikimedia Commons, CC BY 4.0",
  },
  "suzuki-fronx-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/2025_Suzuki_Fronx_Hybrid_front.jpg/1280px-2025_Suzuki_Fronx_Hybrid_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-ertiga-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/2023_Suzuki_Ertiga_Hybrid_GX_%28front%29%2C_South_Surabaya.jpg/1280px-2023_Suzuki_Ertiga_Hybrid_GX_%28front%29%2C_South_Surabaya.jpg",
    imageCredit: "Ảnh: Alex Neman / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-jimny-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/JMN18_Suzuki_Jimny_Sierra_JC_JB74_1.jpg/1280px-JMN18_Suzuki_Jimny_Sierra_JC_JB74_1.jpg",
    imageCredit: "Ảnh: Shirley 501JFW / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Wuling
  "wuling-hongguang-mini-ev-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/2021_Wuling_Hongguang_Mini_EV%2C_front_8.3.23.jpg/1280px-2021_Wuling_Hongguang_Mini_EV%2C_front_8.3.23.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "wuling-macaron-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/2021_Wuling_Hongguang_Mini_EV_Macaron_%28front%29.jpg/1280px-2021_Wuling_Hongguang_Mini_EV_Macaron_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "wuling-bingo-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/63/Kap_Depan_Wuling_Binguo.jpg",
    imageCredit: "Ảnh: Rudiwaka / Wikimedia Commons, CC0",
  },
  // Peugeot
  "peugeot-2008-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Peugeot_2008_B_Facelift_IMG_1185.jpg/1280px-Peugeot_2008_B_Facelift_IMG_1185.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "peugeot-3008-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Peugeot_3008_GT_HYBRID4_%283LA-P845G06H%29_front.jpg/1280px-Peugeot_3008_GT_HYBRID4_%283LA-P845G06H%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Skoda
  "skoda-slavia-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/2021_%C5%A0koda_Slavia_1.5_TSI_Style_%28India%29_front_view.png/1280px-2021_%C5%A0koda_Slavia_1.5_TSI_Style_%28India%29_front_view.png",
    imageCredit: "Ảnh: Athira Murali / Wikimedia Commons, CC BY 3.0",
  },
  "skoda-kushaq-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Skoda_Kushaq_Front.jpg/1280px-Skoda_Kushaq_Front.jpg",
    imageCredit: "Ảnh: Saiphani02 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-karoq-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Skoda_Karoq_Facelift_1X7A0318.jpg/1280px-Skoda_Karoq_Facelift_1X7A0318.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-kodiaq-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/%C5%A0koda_Kodiaq_II_IMG_9433.jpg/1280px-%C5%A0koda_Kodiaq_II_IMG_9433.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Geely & GAC & Lynk & Co & Maserati & Bentley & Jeep & Nissan & Others
  "geely-coolray-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Coolray_Front.jpg/1280px-Coolray_Front.jpg",
    imageCredit: "Ảnh: Ominae / Wikimedia Commons, CC BY-SA 4.0",
  },
  "gac-m6-pro-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/2024_GAC_M6_Pro_1.5T_GDI_GL_7WDCT_in_Peacock_Blue%2C_front_right%2C_07-03-2024.jpg/1280px-2024_GAC_M6_Pro_1.5T_GDI_GL_7WDCT_in_Peacock_Blue%2C_front_right%2C_07-03-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lynk-and-co-02-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/2025_Lynk_%26_Co_02_IAA_2025_DSC_2308.jpg/1280px-2025_Lynk_%26_Co_02_IAA_2025_DSC_2308.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lynk-and-co-01-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/2021_Lynk_%26_Co_01_1.5T_PHEV_front.jpg/1280px-2021_Lynk_%26_Co_01_1.5T_PHEV_front.jpg",
    imageCredit: "Ảnh: Rutger van der Maar / Wikimedia Commons, CC BY 2.0",
  },
  "lynk-and-co-05-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/2021_Lynk_%26_Co_05_%28front%29.jpg/1280px-2021_Lynk_%26_Co_05_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "maserati-grecale-folgore-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/2026_Maserati_Grecale_Folgore_Auto_Zuerich_2026_IMG_8832.jpg/1280px-2026_Maserati_Grecale_Folgore_Auto_Zuerich_2026_IMG_8832.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "maserati-grecale-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Maserati_Grecale_Trofeo_%287BA-MGR30%29_front.jpg/1280px-Maserati_Grecale_Trofeo_%287BA-MGR30%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "maserati-granturismo-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Maserati_GranTurismo_Modena_2023_Front_View.jpg/1280px-Maserati_GranTurismo_Modena_2023_Front_View.jpg",
    imageCredit: "Ảnh: Stefan Oberreuter / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bentley-flying-spur-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2023_Bentley_Flying_Spur_S_V8_in_Viridian%2C_front_left.jpg/1280px-2023_Bentley_Flying_Spur_S_V8_in_Viridian%2C_front_left.jpg",
    imageCredit: "Ảnh: Mr.choppers / Wikimedia Commons, CC BY-SA 3.0",
  },
  "bentley-continental-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Bentley_Continental_GT%2C_IAA_2017%2C_Frankfurt_%281Y7A2192%29.jpg/1280px-Bentley_Continental_GT%2C_IAA_2017%2C_Frankfurt_%281Y7A2192%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "jeep-wrangler-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Jeep_Wrangler_Rubicon_%28JL%29_4xe_1X7A0285.jpg/1280px-Jeep_Wrangler_Rubicon_%28JL%29_4xe_1X7A0285.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "jeep-gladiator-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Jeep_Gladiator_%28JT%29_Rubicon_in_red_-_1of2.jpg/1280px-Jeep_Gladiator_%28JT%29_Rubicon_in_red_-_1of2.jpg",
    imageCredit: "Ảnh: CZmarlin / Wikimedia Commons, CC BY-SA 4.0",
  },
  "jeep-grand-cherokee-l-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Jeep_Grand_Cherokee_L_Overland_Automesse_Ludwigsburg_2022_1X7A5918.jpg/1280px-Jeep_Grand_Cherokee_L_Overland_Automesse_Ludwigsburg_2022_1X7A5918.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "nissan-almera-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/2020_Nissan_Almera_Turbo_VLT_front_view_%28Malaysia%29_02.png/1280px-2020_Nissan_Almera_Turbo_VLT_front_view_%28Malaysia%29_02.png",
    imageCredit: "Ảnh: Automachi / Wikimedia Commons, CC BY 3.0",
  },
  "nissan-kicks-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/2021_Nissan_Kicks_e-Power_%28front%29%2C_South_Surabaya.jpg/1280px-2021_Nissan_Kicks_e-Power_%28front%29%2C_South_Surabaya.jpg",
    imageCredit: "Ảnh: Alex Neman / Wikimedia Commons, CC BY-SA 4.0",
  },
  "haval-jolion-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/2025_Haval_Jolion_white_front.jpg/1280px-2025_Haval_Jolion_white_front.jpg",
    imageCredit: "Ảnh: Throwawayacc222 / Wikimedia Commons, CC0",
  },
  "hongqi-h9-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/2020_Hongqi_H9_%28front%29.jpg/1280px-2020_Hongqi_H9_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hongqi-e-hs9-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/2021_Hongqi_E-HS9_front_quarter_view.jpg/1280px-2021_Hongqi_E-HS9_front_quarter_view.jpg",
    imageCredit: "Ảnh: Querye / Wikimedia Commons, CC BY-SA 4.0",
  },
  "jaecoo-j7-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/2025_Jaecoo_J7_1.5T_DCT_Limited_Edition_Top_light_blue_front.jpg/1280px-2025_Jaecoo_J7_1.5T_DCT_Limited_Edition_Top_light_blue_front.jpg",
    imageCredit: "Ảnh: Throwawayacc222 / Wikimedia Commons, CC0",
  },
  "aston-martin-dbx-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Aston_Martin_DBX707_1X7A0360.jpg/1280px-Aston_Martin_DBX707_1X7A0360.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lotus-emira-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Lotus_Emira_IMG_8023.jpg/1280px-Lotus_Emira_IMG_8023.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "omoda-c5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/2023_Omoda_C5_front_view.png/1280px-2023_Omoda_C5_front_view.png",
    imageCredit: "Ảnh: Autosdeprimera / Wikimedia Commons, CC BY 3.0",
  },
  "ram-1500-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/2025_RAM_1500%2C_front_7.1.25.jpg/1280px-2025_RAM_1500%2C_front_7.1.25.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  // MG & Additional verified photos
  "mg-zs-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/2024_MG_ZS_Hybrid%2B_%28France%29_front_view.png/1280px-2024_MG_ZS_Hybrid%2B_%28France%29_front_view.png",
    imageCredit: "Ảnh: La Revue Automobile / Wikimedia Commons, CC BY 3.0",
  },
  "mg-mg4-ev-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/MG4_EV_Automesse_Ludwigsburg_2022_1X7A5920.jpg/1280px-MG4_EV_Automesse_Ludwigsburg_2022_1X7A5920.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-mg7-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/MG7_TrophyPlus%2C_GIMS_24%2C_Le_Grand-Saconnex_%28GIMS0102-3%29.jpg/1280px-MG7_TrophyPlus%2C_GIMS_24%2C_Le_Grand-Saconnex_%28GIMS0102-3%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-cyberster-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/MG_Cyberster%2C_GIMS_2024%2C_Le_Grand-Saconnex_%28GIMS0135%29.jpg/1280px-MG_Cyberster%2C_GIMS_2024%2C_Le_Grand-Saconnex_%28GIMS0135%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Audi_Q8_55_TFSI_MLB_silver_%282%29.jpg/1280px-Audi_Q8_55_TFSI_MLB_silver_%282%29.jpg",
    imageCredit: "Ảnh: Damian B Oh / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-i10-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/17/2020_Hyundai_Aura_Front.png",
    imageCredit: "Ảnh: Auto Zuto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-venue-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Hyundai_Venue_1.6_GLS_2021.jpg/1280px-Hyundai_Venue_1.6_GLS_2021.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-accent-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Hyundai_Accent_Design_2024_%2853443284447%29.jpg/1280px-Hyundai_Accent_Design_2024_%2853443284447%29.jpg",
    imageCredit: "Ảnh: RL GNZLZ / Wikimedia Commons, CC BY-SA 2.0",
  },
  "hyundai-elantra-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/HYUNDAI_ELANTRA_CN7_China_%282%29.jpg/1280px-HYUNDAI_ELANTRA_CN7_China_%282%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-k3-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Kia_K3_II_facelift_004.jpg/1280px-Kia_K3_II_facelift_004.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-seltos-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Kia_Seltos_IMG_9477.jpg/1280px-Kia_Seltos_IMG_9477.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-carnival-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2025_Kia_Carnival_Hybrid_EX%2C_front_right%2C_10-12-2025.jpg/1280px-2025_Kia_Carnival_Hybrid_EX%2C_front_right%2C_10-12-2025.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-quoris-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Kia_K9_KH_facelift_01_China_2016-04-15.jpg/1280px-Kia_K9_KH_facelift_01_China_2016-04-15.jpg",
    imageCredit: "Ảnh: Navigator84 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-br-v-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Honda_BR-V_DG3_1.5_VX_Meteoroid_Gray_Metallic.jpg/1280px-Honda_BR-V_DG3_1.5_VX_Meteoroid_Gray_Metallic.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-accord-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Honda_Accord_%28CV%29_Washington_DC_Metro_Area%2C_USA_%285%29.jpg/1280px-Honda_Accord_%28CV%29_Washington_DC_Metro_Area%2C_USA_%285%29.jpg",
    imageCredit: "Ảnh: OWS Photography / Wikimedia Commons, CC BY 4.0",
  },
  "ford-ranger-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ford_Ranger_%28T6%2C_P703%29_Wildtrak_IMG_7320.jpg/1280px-Ford_Ranger_%28T6%2C_P703%29_Wildtrak_IMG_7320.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-everest-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Ford_Everest_Limited_2023_Aluminum_Metallic.jpg/1280px-Ford_Everest_Limited_2023_Aluminum_Metallic.jpg",
    imageCredit: "Ảnh: Josh Zafra / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-explorer-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/2020_Ford_Explorer_XLT_02-15-2020_Front.jpg/1280px-2020_Ford_Explorer_XLT_02-15-2020_Front.jpg",
    imageCredit: "Ảnh: SsmIntrigue / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-5-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Mazda_CX-5_%28KF%29_Facelift_1X7A0331_%282%29.jpg/1280px-Mazda_CX-5_%28KF%29_Facelift_1X7A0331_%282%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/MAZDA_CX-8_China_%284%29.jpg/1280px-MAZDA_CX-8_China_%284%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-xpander-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Mitsubishi_Xpander_Cross_2023_%283_-_Cropped%29.jpg/1280px-Mitsubishi_Xpander_Cross_2023_%283_-_Cropped%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-triton-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/2024_Mitsubishi_Triton_2.4_GLX_4x2_in_Graphite_Gray_Metallic%2C_06-08-2024.jpg/1280px-2024_Mitsubishi_Triton_2.4_GLX_4x2_in_Graphite_Gray_Metallic%2C_06-08-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-pajero-sport-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mitsubishi_Pajero_Sport_%283rd_generation%29_1X7A0409.jpg/1280px-Mitsubishi_Pajero_Sport_%283rd_generation%29_1X7A0409.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-polo-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/AW_POLO_TrendLine.jpg/1280px-AW_POLO_TrendLine.jpg",
    imageCredit: "Ảnh: SciroccoR2.0 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-tiguan-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Volkswagen_Tiguan_Allspace_FL_1X7A0302.jpg/1280px-Volkswagen_Tiguan_Allspace_FL_1X7A0302.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-sealion-6-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/BYD_Seal_U_DM-i_GIMS_2024_1X7A2192.jpg/1280px-BYD_Seal_U_DM-i_GIMS_2024_1X7A2192.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-cayenne-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/2023_Porsche_Cayenne_S_IMG_0521.jpg/1280px-2023_Porsche_Cayenne_S_IMG_0521.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-911-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/2025_Porsche_992_Carrera_convertible_DSC_7024_%28cropped%29.jpg/1280px-2025_Porsche_992_Carrera_convertible_DSC_7024_%28cropped%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-rx-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Lexus_RX_450h%2B_%28AALH16%29_1X7A7074.jpg/1280px-Lexus_RX_450h%2B_%28AALH16%29_1X7A7074.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-gx-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/24_Lexus_GX_550_Luxury.jpg/1280px-24_Lexus_GX_550_Luxury.jpg",
    imageCredit: "Ảnh: HJUdall / Wikimedia Commons, CC0",
  },
  "lexus-lm-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Lexus_LM_350h_%28AAWH10%29_IMG_0031.jpg/1280px-Lexus_LM_350h_%28AAWH10%29_IMG_0031.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-s90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/VOLVO_S90_China_%2810%29.jpg/1280px-VOLVO_S90_China_%2810%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-forester-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/22_Subaru_Forester_Wilderness.jpg/1280px-22_Subaru_Forester_Wilderness.jpg",
    imageCredit: "Ảnh: HJUdall / Wikimedia Commons, CC0",
  },
  "suzuki-swift-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Suzuki_Swift_%282024%29_hybrid_DSC_7922.jpg/1280px-Suzuki_Swift_%282024%29_hybrid_DSC_7922.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "peugeot-408-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Peugeot_408_%28crossover%29_1X7A7194.jpg/1280px-Peugeot_408_%28crossover%29_1X7A7194.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "peugeot-5008-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/2021_Peugeot_5008_B_1X7A0132.jpg/1280px-2021_Peugeot_5008_B_1X7A0132.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bentley-bentayga-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2021_Bentley_Bentayga_V8_Auto_1.jpg/1280px-2021_Bentley_Bentayga_V8_Auto_1.jpg",
    imageCredit: "Ảnh: Calreyn88 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "nissan-navara-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/2021_Nissan_Navara_facelift.jpg/1280px-2021_Nissan_Navara_facelift.jpg",
    imageCredit: "Ảnh: Vogue2Voke / Wikimedia Commons, CC BY-SA 4.0",
  },
  "haval-h6-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2021_Haval_H6_PHEV.jpg/1280px-2021_Haval_H6_PHEV.jpg",
    imageCredit: "Ảnh: Chanokchon / Wikimedia Commons, CC BY-SA 4.0",
  },
  "isuzu-d-max-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/2024_Isuzu_D-Max_%28third_generation%29_GIMS_2024_1X7A2055.jpg/1280px-2024_Isuzu_D-Max_%28third_generation%29_GIMS_2024_1X7A2055.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "isuzu-mu-x-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/2021_Isuzu_MU-X.jpg/1280px-2021_Isuzu_MU-X.jpg",
    imageCredit: "Ảnh: Vogue2Voke / Wikimedia Commons, CC BY-SA 4.0",
  },
  "geely-ex5-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Geely_Galaxy_E5_001.jpg/1280px-Geely_Galaxy_E5_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "geely-monjaro-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Geely_Xingyue_L_IMG006.jpg/1280px-Geely_Xingyue_L_IMG006.jpg",
    imageCredit: "Ảnh: Anonymousfox36 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "geely-okavango-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/2022_Geely_Haoyue.jpg/1280px-2022_Geely_Haoyue.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-seal-5-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/2022_BYD_Destroyer_05.jpg/1280px-2022_BYD_Destroyer_05.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-seal-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/BYD_Seal_001.jpg/1280px-BYD_Seal_001.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-mg5-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/MG_5_Scorpio_004.jpg/1280px-MG_5_Scorpio_004.jpg",
    imageCredit: "Ảnh: Quzhouliulian / Wikimedia Commons, CC0",
  },
  "mg-g50-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Maxus_G50_006.jpg/1280px-Maxus_G50_006.jpg",
    imageCredit: "Ảnh: Jengtingchen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "dongfeng-box-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Nammi_01_002.jpg/1280px-Nammi_01_002.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "dongfeng-mage-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Aeolus_Haohan_001.jpg/1280px-Aeolus_Haohan_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "dongfeng-huge-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Aeolus_Haoji_001.jpg/1280px-Aeolus_Haoji_001.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "gac-gs3-emzoom-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Trumpchi_GS3_II_IMG01.jpg/1280px-Trumpchi_GS3_II_IMG01.jpg",
    imageCredit: "Ảnh: Quzhouliulian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "gac-gs8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Trumpchi_GS8_II_front.jpg/1280px-Trumpchi_GS8_II_front.jpg",
    imageCredit: "Ảnh: Tiveyipo / Wikimedia Commons, CC BY-SA 4.0",
  },
  "gac-m8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Trumpchi_M8_II_001.jpg/1280px-Trumpchi_M8_II_001.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-attrage-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Mitsubishi_Mirage_G4_Titanium_Grey.jpg/1280px-Mitsubishi_Mirage_G4_Titanium_Grey.jpg",
    imageCredit: "Ảnh: Ahri.boy / Wikimedia Commons, CC BY 4.0",
  },
  "mitsubishi-outlander-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/2020_Mitsubishi_Outlander_ES_front.jpg/1280px-2020_Mitsubishi_Outlander_ES_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "haima-7x-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Haima_7X_IMG001.jpg/1280px-Haima_7X_IMG001.jpg",
    imageCredit: "Ảnh: Zotyefan / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-brio-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Honda_Brio_in_Thailand_1.jpg/1280px-Honda_Brio_in_Thailand_1.jpg",
    imageCredit: "Ảnh: B20180 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-panamera-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Porsche_972_IMG_9337.jpg/1280px-Porsche_972_IMG_9337.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-creta-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2022_Hyundai_Creta_SE.jpg/1280px-2022_Hyundai_Creta_SE.jpg",
    imageCredit: "Ảnh: Chanokchon / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-defender-130-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Land_Rover_Defender_130_%28L663%29_IMG_9445.jpg/1280px-Land_Rover_Defender_130_%28L663%29_IMG_9445.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "maserati-grancabrio-folgore-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Maserati_GranCabrio_Trofeo%2C_Motortreff_Bella_Italia_2024%2C_Munich_%28P1190427%29.jpg/1280px-Maserati_GranCabrio_Trofeo%2C_Motortreff_Bella_Italia_2024%2C_Munich_%28P1190427%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-3-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/2020_Mazda_CX-3_2.0_Proactive.jpg/1280px-2020_Mazda_CX-3_2.0_Proactive.jpg",
    imageCredit: "Ảnh: Chanokchon / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-c-class-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Mercedes-Benz_C_300_d_AMG_Line_%28W_206%29_%E2%80%93_f_10032024.jpg/1280px-Mercedes-Benz_C_300_d_AMG_Line_%28W_206%29_%E2%80%93_f_10032024.jpg",
    imageCredit: "Ảnh: M 93 / Wikimedia Commons, CC BY-SA 3.0 de",
  },
  "mini-5-door-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Mini_Hatch_%28F65%29_DSC_7522.jpg/1280px-Mini_Hatch_%28F65%29_DSC_7522.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  // Updated & completed model photos matching exact model & generation
  "honda-civic-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/PIMS_2024_-_Honda_Civic_2.0_RS_e-HEV_%28front%29.jpg/1280px-PIMS_2024_-_Honda_Civic_2.0_RS_e-HEV_%28front%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-city-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/2026_Honda_City_e-HEV_RS_%281%29.jpg/1280px-2026_Honda_City_e-HEV_RS_%281%29.jpg",
    imageCredit: "Ảnh: Chanokchon / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx5-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Mazda_CX-5_%28KF%29_Facelift_1X7A0331_%282%29.jpg/1280px-Mazda_CX-5_%28KF%29_Facelift_1X7A0331_%282%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-ranger-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/PIMS_2024_-_Ford_Ranger_2.0_Turbo_Wildtrak_4x2.jpg/1280px-PIMS_2024_-_Ford_Ranger_2.0_Turbo_Wildtrak_4x2.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-revuelto-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg/1280px-Lamborghini_Revuelto_DSC_6985_%28cropped%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "acura-nsx-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/ACURA_NSX_China.jpg/1280px-ACURA_NSX_China.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-m3-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/BMW_M3_Competition_%28G80%29_1X7A0170.jpg/1280px-BMW_M3_Competition_%28G80%29_1X7A0170.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-f150-raptor-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/2021_Ford_F-150_Raptor%2C_front.jpg/1280px-2021_Ford_F-150_Raptor%2C_front.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-evoque-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Range_Rover_Evoque_%28L551%29_IMG_2660.jpg/1280px-Range_Rover_Evoque_%28L551%29_IMG_2660.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-hilux-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Toyota_HiLux_GR_Sport_1X7A7281.jpg/1280px-Toyota_HiLux_GR_Sport_1X7A7281.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-land-cruiser-fj-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Toyota_Land_Cruiser_FJ_VX.jpg/1280px-Toyota_Land_Cruiser_FJ_VX.jpg",
    imageCredit: "Ảnh: TTTNIS / Wikimedia Commons, CC0",
  },
  "bestune-xiaoma-222-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Bestune_Pony_006.jpg/1280px-Bestune_Pony_006.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "byd-sealion-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/BYD_Song_Pro_DM-i_facelift_008.jpg/1280px-BYD_Song_Pro_DM-i_facelift_008.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "byd-m9-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/BYD_Xia_005.jpg/1280px-BYD_Xia_005.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "geely-ex2-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Geely_EX2_E22H_Pro_Comet_Gray_02.jpg/1280px-Geely_EX2_E22H_Pro_Comet_Gray_02.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "geely-ex5-em-i-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Geely_Galaxy_Starship_7_001.jpg/1280px-Geely_Galaxy_Starship_7_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "haima-7x-e-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Haima_7X_003.jpg/1280px-Haima_7X_003.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "jaecoo-j5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Jaecoo_J5_EV_Light_Sea_Green_01.jpg/1280px-Jaecoo_J5_EV_Light_Sea_Green_01.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-carens-clavis-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/2025_kia_Carens_Clavis_Facelift_1.5_T-GDi_7DCT_%283%29.jpg/1280px-2025_kia_Carens_Clavis_Facelift_1.5_T-GDi_7DCT_%283%29.jpg",
    imageCredit: "Ảnh: Avante2025 / Wikimedia Commons, CC BY 4.0",
  },
  "lynk-and-co-900-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Lynk_%26_Co_900_004.jpg/1280px-Lynk_%26_Co_900_004.jpg",
    imageCredit: "Ảnh: KitsuneDP / Wikimedia Commons, CC0",
  },
  "mg-gt-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d6/MG_GT.jpg",
    imageCredit: "Ảnh: Rutger van der Maar / Wikimedia Commons, CC BY 2.0",
  },
  "mg-rx5-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Roewe_RX5_III_003.jpg/1280px-Roewe_RX5_III_003.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-destinator-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2025_Mitsubishi_Destinator_Ultimate_prototype_spec_%28Indonesia%29_front_view.jpg/1280px-2025_Mitsubishi_Destinator_Ultimate_prototype_spec_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-cayenne-ev-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Porsche_Cayenne_Electric_Turbo_IMG_8936.jpg/1280px-Porsche_Cayenne_Electric_Turbo_IMG_8936.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-teramont-pro-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Volkswagen_Teramont_Pro_001.jpg/1280px-Volkswagen_Teramont_Pro_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "volvo-es90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Volvo_ES90_IAA_2025_DSC_1357.jpg/1280px-Volvo_ES90_IAA_2025_DSC_1357.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-minio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Newone-GreenSM_VinFast_Minio_Green_01.jpg/1280px-Newone-GreenSM_VinFast_Minio_Green_01.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-ec-van-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Newone_-_VinFast_EC_Van_Xanh_SM_GSM_001.jpg/1280px-Newone_-_VinFast_EC_Van_Xanh_SM_GSM_001.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-herio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/VinFast_Herio_Green_GreenGSM_taxi_01.jpg/1280px-VinFast_Herio_Green_GreenGSM_taxi_01.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-nerio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/VinFast_Nerio_Green_GreenGSM_taxi.jpg/1280px-VinFast_Nerio_Green_GreenGSM_taxi.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-limo-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/VinFast_Limo_Green_Limo_Black_01.jpg/1280px-VinFast_Limo_Green_Limo_Black_01.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-mpv-7-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/2025_VinFast_Limo_Green_%28Vietnam%29_front_view.png/1280px-2025_VinFast_Limo_Green_%28Vietnam%29_front_view.png",
    imageCredit: "Ảnh: VinhXXX / Wikimedia Commons, CC BY 3.0",
  },
  "vinfast-vf-wild-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/VinFast_Wild_at_GJAW_2025_in_Indonesia.jpg/1280px-VinFast_Wild_at_GJAW_2025_in_Indonesia.jpg",
    imageCredit: "Ảnh: Sulthan Naufal / Wikimedia Commons, CC BY 4.0",
  },
  "wuling-grango-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Wuling_Jiachen_006.jpg/1280px-Wuling_Jiachen_006.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "wuling-darion-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Wuling_Starlight_730_001.jpg/1280px-Wuling_Starlight_730_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  // Clean front / 3-quarter front replacements for rear, interior, hood, police, taxi, or obstructed photos
  "bmw-m3-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/BMW_M3_Competition_M_xDrive_%28G80%29_front.jpg/1280px-BMW_M3_Competition_M_xDrive_%28G80%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/2020_Audi_RS_Q8_Front_End.jpg/1280px-2020_Audi_RS_Q8_Front_End.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-5-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/BMW_i5_eDrive40_M_Sport_%28G60%29_front.jpg/1280px-BMW_i5_eDrive40_M_Sport_%28G60%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-sealion-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/2022_BYD_Song_Pro_DM-i_%28front%29.jpg/1280px-2022_BYD_Song_Pro_DM-i_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "dongfeng-box-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Nammi_01_001.jpg/1280px-Nammi_01_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "kia-k3-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Kia_K3_II_facelift_001.jpg/1280px-Kia_K3_II_facelift_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-seltos-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/2024_Kia_Seltos_EX%2C_front_right%2C_03-15-2026.jpg/1280px-2024_Kia_Seltos_EX%2C_front_right%2C_03-15-2026.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-defender-130-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Land_Rover_Defender_130%2C_Auto_2024%2C_Zurich_%28PANA0797%29.jpg/1280px-Land_Rover_Defender_130%2C_Auto_2024%2C_Zurich_%28PANA0797%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lm-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lexus_LM_350h_AWD_AAWH10_Sonic_Titanium_-_front.jpg/1280px-Lexus_LM_350h_AWD_AAWH10_Sonic_Titanium_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lynk-and-co-900-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Lynk_%26_Co_900_001.jpg/1280px-Lynk_%26_Co_900_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "mazda-mx-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/2024_Mazda_MX-5_hardtop_front.jpg/1280px-2024_Mazda_MX-5_hardtop_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-cla-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Mercedes-Benz_CLA_180_Night_Edition_%28C118%29_front.jpg/1280px-Mercedes-Benz_CLA_180_Night_Edition_%28C118%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-gle-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Mercedes-Benz_GLE_53_AMG_4MATIC%2B_%28V167%2C_2025%29_%2854718693997%29.jpg/1280px-Mercedes-Benz_GLE_53_AMG_4MATIC%2B_%28V167%2C_2025%29_%2854718693997%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC0",
  },
  "mg-mg5-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/MG_5_Scorpio_001.jpg/1280px-MG_5_Scorpio_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-gt-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/MG_5_II_facelift_001.jpg/1280px-MG_5_II_facelift_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "mg-rx5-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Roewe_RX5_III_001.jpg/1280px-Roewe_RX5_III_001.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-mg7-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/MG_7_II_001.jpg/1280px-MG_7_II_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-5-door-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/BMW_MINI_5door_COOPER_S_%28F55%29_front.JPG/1280px-BMW_MINI_5door_COOPER_S_%28F55%29_front.JPG",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-macan-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Porsche_Macan_GTS_%2895B%29_front.jpg/1280px-Porsche_Macan_GTS_%2895B%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-cayenne-ev-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Porsche_Cayenne_Electric_Turbo_IMG_8941.jpg/1280px-Porsche_Cayenne_Electric_Turbo_IMG_8941.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-cayenne-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Porsche_Cayenne_GTS_%28PO536%29_front.jpg/1280px-Porsche_Cayenne_GTS_%28PO536%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-911-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/2025_Porsche_992_Carrera_convertible_DSC_7026_%28cropped%29.jpg/1280px-2025_Porsche_992_Carrera_convertible_DSC_7026_%28cropped%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-7-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/BMW_740i_%28G70%2C_2026%29_%2855206388807%29.jpg/1280px-BMW_740i_%28G70%2C_2026%29_%2855206388807%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC0",
  },
  "kia-carens-clavis-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d8/2025_Kia_Carens_Clavis_HTX_Plus.png",
    imageCredit: "Ảnh: Manish Bhardwaj / Wikimedia Commons, CC BY 4.0",
  },
  "land-rover-range-rover-sport-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Land_Rover_RANGE_ROVER_SPORT_DYNAMIC_HSE_D300_%28L461%29_front.jpg/1280px-Land_Rover_RANGE_ROVER_SPORT_DYNAMIC_HSE_D300_%28L461%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "lexus-lx-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Lexus_LX_600_%22EXECUTIVE%22_%283BA-VJA310W-GKULZ%29_front.jpg/1280px-Lexus_LX_600_%22EXECUTIVE%22_%283BA-VJA310W-GKULZ%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "wuling-bingo-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/2024_Wuling_BinguoEV_Long_Range_%28Indonesia%29_front_view.jpg/1280px-2024_Wuling_BinguoEV_Long_Range_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-xc90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/2025_Volvo_XC90_B5_Dark_AWD_front.jpg/1280px-2025_Volvo_XC90_B5_Dark_AWD_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bestune-xiaoma-222-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Bestune_Pony_001.jpg/1280px-Bestune_Pony_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-8-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/BMW_840i_Gran_Coup%C3%A9_M_Sport_%28G16%29_front.jpg/1280px-BMW_840i_Gran_Coup%C3%A9_M_Sport_%28G16%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "gac-m6-pro-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Trumpchi_M6_Pro_001.jpg/1280px-Trumpchi_M6_Pro_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-7-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/2025_VinFast_VF_7_in_Vinfast_Blue%2C_front_right.jpg/1280px-2025_VinFast_VF_7_in_Vinfast_Blue%2C_front_right.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-ec-van-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Newone_-_VinFast_EC_Van_Xanh_SM_GSM_004.jpg/1280px-Newone_-_VinFast_EC_Van_Xanh_SM_GSM_004.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-herio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/2024_VinFast_VF5%2C_front_left%2C_06-14-2024.jpg/1280px-2024_VinFast_VF5%2C_front_left%2C_06-14-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-nerio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/A_VinFast_VF_e34_charging_at_Vincom%2B_K%E1%BB%B3_Anh%2C_H%C3%A0_T%C4%A9nh%2C_Vi%E1%BB%87t_Nam_2023.jpg/1280px-A_VinFast_VF_e34_charging_at_Vincom%2B_K%E1%BB%B3_Anh%2C_H%C3%A0_T%C4%A9nh%2C_Vi%E1%BB%87t_Nam_2023.jpg",
    imageCredit: "Ảnh: Tttrung / Wikimedia Commons, CC0",
  },
  "vinfast-president-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Newone_-_Black_VinFast_President_08.jpg/1280px-Newone_-_Black_VinFast_President_08.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "geely-ex2-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Geely_Xingyuan_001.jpg/1280px-Geely_Xingyuan_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "haima-7x-e-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/64/Haima_7X_002.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-custin-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Hyundai_Custin_1.5_T-GDI_GLS_2024_%281%29.jpg/1280px-Hyundai_Custin_1.5_T-GDI_GLS_2024_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-minio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Newone-GreenSM_VinFast_Minio_Green_03_%28cropped%29.jpg/1280px-Newone-GreenSM_VinFast_Minio_Green_03_%28cropped%29.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-xl7-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/2026_Suzuki_XL7_New_Alpha_Hybrid_%28front%29%2C_Pakuwon_Trade_Center%2C_West_Surabaya.jpg/1280px-2026_Suzuki_XL7_New_Alpha_Hybrid_%28front%29%2C_Pakuwon_Trade_Center%2C_West_Surabaya.jpg",
    imageCredit: "Ảnh: Alex Neman / Wikimedia Commons, CC BY-SA 4.0",
  },
};
