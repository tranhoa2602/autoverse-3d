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
  "bmw-x1-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/BMW_X1_xDrive20i_%28U11%29_front.jpg/1280px-BMW_X1_xDrive20i_%28U11%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-3-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/BMW_G20%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1393%29.jpg/1280px-BMW_G20%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1393%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x3-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/BMW_G45_X3_M50_DSC_7047.jpg/1280px-BMW_G45_X3_M50_DSC_7047.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-5-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/BMW_G60_520d_IAA_2023_1X7A0757.jpg/1280px-BMW_G60_520d_IAA_2023_1X7A0757.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-4-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/BMW_G23_IAA_2021_1X7A0115.jpg/1280px-BMW_G23_IAA_2021_1X7A0115.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x4-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/BMW_X4%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1887%29.jpg/1280px-BMW_X4%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1887%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-z4-roadster-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/BMW_Z4%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1387%29.jpg/1280px-BMW_Z4%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1387%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-ix3-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/BMW_iX3_NA5_IAA_2025_DSC_1684.jpg/1280px-BMW_iX3_NA5_IAA_2025_DSC_1684.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/2023_BMW_X6_M_%28G06%29_IAA_2023_1X7A0767.jpg/1280px-2023_BMW_X6_M_%28G06%29_IAA_2023_1X7A0767.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-series-7-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/BMW_740i_%28G70%2C_2026%29_%2855206388807%29.jpg/1280px-BMW_740i_%28G70%2C_2026%29_%2855206388807%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC0",
  },
  "bmw-series-8-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/BMW_G16_at_IAA_2019_IMG_0624.jpg/1280px-BMW_G16_at_IAA_2019_IMG_0624.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/2025_VinFast_VF_7_in_Vinfast_Blue%2C_front_right.jpg/1280px-2025_VinFast_VF_7_in_Vinfast_Blue%2C_front_right.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-vf-9-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/VinFast_VF_9%2C_front_view.jpg/1280px-VinFast_VF_9%2C_front_view.jpg",
    imageCredit: "Ảnh: Baoothersks / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-president-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Newone_-_Black_VinFast_President_08.jpg/1280px-Newone_-_Black_VinFast_President_08.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-cla-2026": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Mercedes-Benz_C118_IMG_2673.jpg/1280px-Mercedes-Benz_C118_IMG_2673.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Mercedes-Benz CLA)" },
  "mercedes-benz-eqb-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Mercedes-Benz_EQB%2C_IAA_2021%2C_Munich_%28IAA10427%29.jpg/1280px-Mercedes-Benz_EQB%2C_IAA_2021%2C_Munich_%28IAA10427%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-glc-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Mercedes-Benz_GLC_220d_4MATIC_%28X254%29_front.jpg/1280px-Mercedes-Benz_GLC_220d_4MATIC_%28X254%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-e-class-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Mercedes-Benz_W214_IAA_2023_1X7A0276.jpg/1280px-Mercedes-Benz_W214_IAA_2023_1X7A0276.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-gla-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Mercedes-Benz_H247_%282023%29_Auto_Zuerich_2023_1X7A0928.jpg/1280px-Mercedes-Benz_H247_%282023%29_Auto_Zuerich_2023_1X7A0928.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-eqe-suv-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Mercedes-Benz_EQE_350_4MATIC_SUV_Launch_Edition_%28X294%29_front.jpg/1280px-Mercedes-Benz_EQE_350_4MATIC_SUV_Launch_Edition_%28X294%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-gle-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Mercedes-Benz_GLE_53_AMG_4MATIC%2B_%28V167%2C_2025%29_%2854718693997%29.jpg/1280px-Mercedes-Benz_GLE_53_AMG_4MATIC%2B_%28V167%2C_2025%29_%2854718693997%29.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC0",
  },
  "mercedes-benz-eqs-suv-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Mercedes-Benz_EQS_450_4MATIC_SUV_%28X296%29_front.jpg/1280px-Mercedes-Benz_EQS_450_4MATIC_SUV_%28X296%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-eqs-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Mercedes-Benz_V297_IAA_2021_1X7A0245.jpg/1280px-Mercedes-Benz_V297_IAA_2021_1X7A0245.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Mercedes-Benz_W223_IAA_2021_1X7A0206.jpg/1280px-Mercedes-Benz_W223_IAA_2021_1X7A0206.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-gls-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mercedes-Maybach_GLS_600_4MATIC_%28X167%29_front.jpg/1280px-Mercedes-Maybach_GLS_600_4MATIC_%28X167%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-amg-sl-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Mercedes-AMG_SL_63_4MATIC%2B_%28R232%29_front.jpg/1280px-Mercedes-AMG_SL_63_4MATIC%2B_%28R232%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Audi_Q3_Sportback_at_IAA_2019_IMG_0287.jpg/1280px-Audi_Q3_Sportback_at_IAA_2019_IMG_0287.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-a6-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/2019_Audi_A6_55_TFSI_Quattro_Progressiv_Quattro_S-Line_in_Daytona_Grey_Pearlescent%2C_Front_Left%2C_11-25-2022.jpg/1280px-2019_Audi_A6_55_TFSI_Quattro_Progressiv_Quattro_S-Line_in_Daytona_Grey_Pearlescent%2C_Front_Left%2C_11-25-2022.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q5-2026": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Audi_Q5_2.0_TDI_quattro_S_line_%28GU%29_%E2%80%93_f_13102025.jpg/1280px-Audi_Q5_2.0_TDI_quattro_S_line_%28GU%29_%E2%80%93_f_13102025.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi Q5)" },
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Audi_A6_Avant_e-tron_%28front_three-quarter_view%29_at_Japan_Mobility_Show_Kansai_2025.jpg/1280px-Audi_A6_Avant_e-tron_%28front_three-quarter_view%29_at_Japan_Mobility_Show_Kansai_2025.jpg",
    imageCredit: "Ảnh: Aos.1905 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-a8l-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Audi_A8_L_55_TFSI_Quattro_S_Line_Premium_D5_FL_Mythos_Black_Metallic_%2842%29.jpg/1280px-Audi_A8_L_55_TFSI_Quattro_S_Line_Premium_D5_FL_Mythos_Black_Metallic_%2842%29.jpg",
    imageCredit: "Ảnh: Damian B Oh / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-e-tron-gt-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Audi_RS_e-tron_GT_quattro_%28front_view%29.jpg/1280px-Audi_RS_e-tron_GT_quattro_%28front_view%29.jpg",
    imageCredit: "Ảnh: Nimda01 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-stargazer-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/2022_Hyundai_Stargazer_Prime_%28Indonesia%29_front_view_01.jpg/1280px-2022_Hyundai_Stargazer_Prime_%28Indonesia%29_front_view_01.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-kona-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2024_Hyundai_Kona%2C_front_NYIAS_2023.jpg/1280px-2024_Hyundai_Kona%2C_front_NYIAS_2023.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-custin-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Hyundai_Custin_1.5_T-GDI_GLS_2024_%281%29.jpg/1280px-Hyundai_Custin_1.5_T-GDI_GLS_2024_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-tucson-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_%28NX4%29_1X7A0424.jpg/1280px-Hyundai_Tucson_%28NX4%29_1X7A0424.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-santa-fe-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/PIMS_2024_-_Hyundai_Santa_Fe_1.6_Calligraphy_Hybrid_front.jpg/1280px-PIMS_2024_-_Hyundai_Santa_Fe_1.6_Calligraphy_Hybrid_front.jpg",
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
  "kia-carnival-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Kia_Carnival_KA4_1.6_SX%2B_Turbo_Hybrid_Ivory_Silver_-_front.jpg/1280px-Kia_Carnival_KA4_1.6_SX%2B_Turbo_Hybrid_Ivory_Silver_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-morning-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/2024_Kia_Picanto_%28JA%29_IAA_2025_DSC_1271.jpg/1280px-2024_Kia_Picanto_%28JA%29_IAA_2025_DSC_1271.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-carens-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/2022_Kia_Carens_1.4_Premiere_%28Indonesia%29_front_view.jpg/1280px-2022_Kia_Carens_1.4_Premiere_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-sonet-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Left_look_of_Kia_New_Sonet_during_GIIAS_2026_in_Bandung_20260913_172522.jpg/1280px-Left_look_of_Kia_New_Sonet_during_GIIAS_2026_in_Bandung_20260913_172522.jpg",
    imageCredit: "Ảnh: M Raisfath / Wikimedia Commons, CC BY 4.0",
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
  "honda-hr-v-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Honda_HR-V_RV4_1.5_RS_e-HEV_Sand_Khaki_Pearl_-_front.jpg/1280px-Honda_HR-V_RV4_1.5_RS_e-HEV_Sand_Khaki_Pearl_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-cr-v-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Honda_CR-V_2.0_RS_e-HEV_2024_%281%29.jpg/1280px-Honda_CR-V_2.0_RS_e-HEV_2024_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-civic-type-r-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/PIMS_2024_-_2025_Honda_Civic_Mugen_Type_R_Group-A_%28front%29.jpg/1280px-PIMS_2024_-_2025_Honda_Civic_Mugen_Type_R_Group-A_%28front%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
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
  "mazda-mazda2-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/2025_Mazda_MAZDA2_G15_Evolve_front.jpg/1280px-2025_Mazda_MAZDA2_G15_Evolve_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-mx-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/2024_Mazda_MX-5_hardtop_front.jpg/1280px-2024_Mazda_MX-5_hardtop_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-60-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Mazda_CX-60_PHEV_Automesse_Ludwigsburg_2022_1X7A5890.jpg/1280px-Mazda_CX-60_PHEV_Automesse_Ludwigsburg_2022_1X7A5890.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/2024_Mazda_CX-90%2C_front_1.18.23.jpg/1280px-2024_Mazda_CX-90%2C_front_1.18.23.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-xforce-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/2023_Mitsubishi_Xforce_Ultimate_%28Indonesia%29_front_view_01.jpg/1280px-2023_Mitsubishi_Xforce_Ultimate_%28Indonesia%29_front_view_01.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-virtus-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Volkswagen_Virtus_Topline_front_20230520.jpg/1280px-2023_Volkswagen_Virtus_Topline_front_20230520.jpg",
    imageCredit: "Ảnh: Dairokkan9 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-t-cross-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Volkswagen_T-Cross%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0742%29.jpg/1280px-Volkswagen_T-Cross%2C_GIMS_2019%2C_Le_Grand-Saconnex_%28GIMS0742%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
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
  "byd-dolphin-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BYD_Dolphin_IAA_2023_1X7A0634.jpg/1280px-BYD_Dolphin_IAA_2023_1X7A0634.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-m6-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/2026_BYD_M6_Cross_DM-i_Advanced_%28Indonesia%29_front_view.jpg/1280px-2026_BYD_M6_Cross_DM-i_Advanced_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-han-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/BYD_Han_EV_IAA_2023_1X7A0645.jpg/1280px-BYD_Han_EV_IAA_2023_1X7A0645.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-macan-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/2022_Porsche_Macan_GTS_Auto_Zuerich_2021_IMG_0044.jpg/1280px-2022_Porsche_Macan_GTS_Auto_Zuerich_2021_IMG_0044.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-macan-ev-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/2025_Porsche_Macan_Turbo_%28United_States%29_front_view.jpg/1280px-2025_Porsche_Macan_Turbo_%28United_States%29_front_view.jpg",
    imageCredit: "Ảnh: Charles / Wikimedia Commons, CC BY 2.0",
  },
  "porsche-taycan-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Porsche_Taycan_Turbo_GT_%2853877763941%29.jpg/1280px-Porsche_Taycan_Turbo_GT_%2853877763941%29.jpg",
    imageCredit: "Ảnh: David Merrett / Wikimedia Commons, CC BY 2.0",
  },
  "lexus-es-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/LEXUS_ES_300h%28XZ10%29_China_%2821%29.jpg/1280px-LEXUS_ES_300h%28XZ10%29_China_%2821%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-nx-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2023_Lexus_NX_450h%2C_front_4.5.23.jpg/1280px-2023_Lexus_NX_450h%2C_front_4.5.23.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Lexus NX)" },
  "lexus-lx-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Lexus_LX_600_%22EXECUTIVE%22_%283BA-VJA310W-GKULZ%29_front.jpg/1280px-Lexus_LX_600_%22EXECUTIVE%22_%283BA-VJA310W-GKULZ%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-v60-cross-country-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/2023_Volvo_V60_Cross_Country_B5_Plus%2C_front_left%2C_02-06-2023.jpg/1280px-2023_Volvo_V60_Cross_Country_B5_Plus%2C_front_left%2C_02-06-2023.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-xc60-2026": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Front.jpg/1280px-2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Volvo XC60)" },
  "volvo-xc90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/2025_Volvo_XC90_B5_Dark_AWD_front.jpg/1280px-2025_Volvo_XC90_B5_Dark_AWD_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-ex90-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/2023_Volvo_EX90_%28China%29_front_view.png/1280px-2023_Volvo_EX90_%28China%29_front_view.png",
    imageCredit: "Ảnh: Autosdeprimera / Wikimedia Commons, CC BY 3.0",
  },
  "land-rover-range-rover-evoque-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Land_Rover_RANGE_ROVER_EVOQUE_DYNAMIC_HSE_PHEV_%28L551%29_front.jpg/1280px-Land_Rover_RANGE_ROVER_EVOQUE_DYNAMIC_HSE_PHEV_%28L551%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-range-rover-velar-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/2020_Range_Rover_Velar_P250_S_R-Dynamic_front.jpg/1280px-2020_Range_Rover_Velar_P250_S_R-Dynamic_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-range-rover-sport-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Land_Rover_RANGE_ROVER_SPORT_DYNAMIC_HSE_D300_%28L461%29_front.jpg/1280px-Land_Rover_RANGE_ROVER_SPORT_DYNAMIC_HSE_D300_%28L461%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "mini-aceman-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/BMW_MINI_ACEMAN_SE_%28J05%29_front.jpg/1280px-BMW_MINI_ACEMAN_SE_%28J05%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-3-door-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Mini_Hatch_%28J01%29_Cooper_S_IAA_2023_1X7A0724.jpg/1280px-Mini_Hatch_%28J01%29_Cooper_S_IAA_2023_1X7A0724.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-jcw-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/2017_Mini_Countryman_F60_John_Cooper_Works_%281%29.jpg/1280px-2017_Mini_Countryman_F60_John_Cooper_Works_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mini-countryman-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Mini_Countryman_%28U25%29_SE_IAA_2023_1X7A0735.jpg/1280px-Mini_Countryman_%28U25%29_SE_IAA_2023_1X7A0735.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-crosstrek-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Subaru_Crosstrek_5AA-GUE%2C_front_perspective_view.jpg/1280px-Subaru_Crosstrek_5AA-GUE%2C_front_perspective_view.jpg",
    imageCredit: "Ảnh: Raum 7597 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-br-z-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/2022_Subaru_BRZ_Limited_in_Crystal_Black_Silica%2C_front_right_%28NYIAS_2022%29.jpg/1280px-2022_Subaru_BRZ_Limited_in_Crystal_Black_Silica%2C_front_right_%28NYIAS_2022%29.jpg",
    imageCredit: "Ảnh: Mr.choppers / Wikimedia Commons, CC BY-SA 3.0",
  },
  "subaru-wrx-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/2022_Subaru_WRX_GT_in_Ceramic_White%2C_front_left_%28NYIAS_2022%29.jpg/1280px-2022_Subaru_WRX_GT_in_Ceramic_White%2C_front_left_%28NYIAS_2022%29.jpg",
    imageCredit: "Ảnh: Mr.choppers / Wikimedia Commons, CC BY-SA 3.0",
  },
  "subaru-outback-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/2023_Subaru_Outback_Premium%2C_front_right%2C_09-09-2023.jpg/1280px-2023_Subaru_Outback_Premium%2C_front_right%2C_09-09-2023.jpg",
    imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-xl7-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/2026_Suzuki_XL7_New_Alpha_Hybrid_%28front%29%2C_Pakuwon_Trade_Center%2C_West_Surabaya.jpg/1280px-2026_Suzuki_XL7_New_Alpha_Hybrid_%28front%29%2C_Pakuwon_Trade_Center%2C_West_Surabaya.jpg",
    imageCredit: "Ảnh: Alex Neman / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-fronx-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/2025_Suzuki_Fronx_Hybrid_front.jpg/1280px-2025_Suzuki_Fronx_Hybrid_front.jpg",
    imageCredit: "Ảnh: LuvsMG481 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-ertiga-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Suzuki_Ertiga_GX_1.5_-_Indonesia_International_Motor_Show_2018_-_Front_view_-_April_26_2018.jpg/1280px-Suzuki_Ertiga_GX_1.5_-_Indonesia_International_Motor_Show_2018_-_Front_view_-_April_26_2018.jpg",
    imageCredit: "Ảnh: Wilzz99 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "suzuki-jimny-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/JMN18_Suzuki_Jimny_Sierra_JC_JB74_1.jpg/1280px-JMN18_Suzuki_Jimny_Sierra_JC_JB74_1.jpg",
    imageCredit: "Ảnh: Shirley 501JFW / Wikimedia Commons, CC BY-SA 4.0",
  },
  "wuling-hongguang-mini-ev-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/2021_Wuling_Hongguang_Mini_EV%2C_front_8.3.23.jpg/1280px-2021_Wuling_Hongguang_Mini_EV%2C_front_8.3.23.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "wuling-macaron-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/2021_Wuling_Hongguang_Mini_EV_Macaron_%28front%29.jpg/1280px-2021_Wuling_Hongguang_Mini_EV_Macaron_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "wuling-bingo-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2024_Wuling_Binguo_Front_%28Indonesia%29.jpg/1280px-2024_Wuling_Binguo_Front_%28Indonesia%29.jpg",
    imageCredit: "Ảnh: Mocarey15 / Wikimedia Commons, CC0",
  },
  "peugeot-2008-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Peugeot_2008_B_Facelift_IMG_1185.jpg/1280px-Peugeot_2008_B_Facelift_IMG_1185.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "peugeot-3008-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Peugeot_3008_GT_HYBRID4_%283LA-P845G06H%29_front.jpg/1280px-Peugeot_3008_GT_HYBRID4_%283LA-P845G06H%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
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
  "geely-coolray-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Coolray_Front.jpg/1280px-Coolray_Front.jpg",
    imageCredit: "Ảnh: Ominae / Wikimedia Commons, CC BY-SA 4.0",
  },
  "gac-m6-pro-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Trumpchi_M6_Pro_001.jpg/1280px-Trumpchi_M6_Pro_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/FAW_Hongqi_H9_For_Guangzhou_Auto_Show_2020.jpg/1280px-FAW_Hongqi_H9_For_Guangzhou_Auto_Show_2020.jpg",
    imageCredit: "Ảnh: Nissangeniss / Wikimedia Commons, CC BY-SA 4.0",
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
  "mg-zs-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/MG_ZS_EV_Facelift_Automesse_Ludwigsburg_2022_1X7A5928.jpg/1280px-MG_ZS_EV_Facelift_Automesse_Ludwigsburg_2022_1X7A5928.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-mg4-ev-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/MG4_EV_Automesse_Ludwigsburg_2022_1X7A5920.jpg/1280px-MG4_EV_Automesse_Ludwigsburg_2022_1X7A5920.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-mg7-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/MG_7_II_001.jpg/1280px-MG_7_II_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-cyberster-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/MG_Cyberster%2C_GIMS_2024%2C_Le_Grand-Saconnex_%28GIMS0135%29.jpg/1280px-MG_Cyberster%2C_GIMS_2024%2C_Le_Grand-Saconnex_%28GIMS0135%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/2020_Audi_RS_Q8_Front_End.jpg/1280px-2020_Audi_RS_Q8_Front_End.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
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
  "hyundai-elantra-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/2024_Hyundai_Elantra_%28facelift%29%2C_front_2.2.24.jpg/1280px-2024_Hyundai_Elantra_%28facelift%29%2C_front_2.2.24.jpg", imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0" },
  "kia-k3-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Kia_K3_II_facelift_001.jpg/1280px-Kia_K3_II_facelift_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-seltos-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Front-right_look_of_Kia_All-new_Seltos_during_GIIAS_2026_in_Bandung_20260913_162902.jpg/1280px-Front-right_look_of_Kia_All-new_Seltos_during_GIIAS_2026_in_Bandung_20260913_162902.jpg",
    imageCredit: "Ảnh: M Raisfath / Wikimedia Commons, CC BY 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Ford_Everest_III_02_--_Bangkok_Motor_Show_--_2022-03-23.jpg/1280px-Ford_Everest_III_02_--_Bangkok_Motor_Show_--_2022-03-23.jpg",
    imageCredit: "Ảnh: Navigator84 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-explorer-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/2020_Ford_Explorer_XLT_02-15-2020_Front.jpg/1280px-2020_Ford_Explorer_XLT_02-15-2020_Front.jpg",
    imageCredit: "Ảnh: SsmIntrigue / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mazda-cx-5-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Front-right_view_of_Mazda_CX-5_during_GIIAS_2026_in_Bandung_20260911_170341.jpg/1280px-Front-right_view_of_Mazda_CX-5_during_GIIAS_2026_in_Bandung_20260911_170341.jpg",
    imageCredit: "Ảnh: M Raisfath / Wikimedia Commons, CC BY 4.0",
  },
  "mazda-cx-8-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/MAZDA_CX-8_China_%284%29.jpg/1280px-MAZDA_CX-8_China_%284%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-xpander-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/2022_Mitsubishi_Xpander_Cross_%28Indonesia%29_front_view.jpg/1280px-2022_Mitsubishi_Xpander_Cross_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Porsche_Cayenne_GTS_%28PO536%29_front.jpg/1280px-Porsche_Cayenne_GTS_%28PO536%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-911-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/2025_Porsche_992_Carrera_convertible_DSC_7026_%28cropped%29.jpg/1280px-2025_Porsche_992_Carrera_convertible_DSC_7026_%28cropped%29.jpg",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Lexus_LM_350h_AWD_AAWH10_Sonic_Titanium_-_front.jpg/1280px-Lexus_LM_350h_AWD_AAWH10_Sonic_Titanium_-_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/MG_5_Scorpio_001.jpg/1280px-MG_5_Scorpio_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mg-g50-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Maxus_G50_006.jpg/1280px-Maxus_G50_006.jpg",
    imageCredit: "Ảnh: Jengtingchen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "dongfeng-box-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Dongfeng_Nammi_01_at_Auto_Guangzhou_2023_20231126.jpg/1280px-Dongfeng_Nammi_01_at_Auto_Guangzhou_2023_20231126.jpg",
    imageCredit: "Ảnh: Tim Wu / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/GAC_Trumpchi_M8_Grand_Master_For_Guangzhou_International_Auto_Show_2022.jpg/1280px-GAC_Trumpchi_M8_Grand_Master_For_Guangzhou_International_Auto_Show_2022.jpg",
    imageCredit: "Ảnh: Nissangeniss / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-attrage-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Mitsubishi_Mirage_G4_Titanium_Grey.jpg/1280px-Mitsubishi_Mirage_G4_Titanium_Grey.jpg",
    imageCredit: "Ảnh: Ahri.boy / Wikimedia Commons, CC BY 4.0",
  },
  "mitsubishi-outlander-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Mitsubishi_Outlander_GT_PHEV_NYCD_300J%2C_NYIAS_2022.jpg/1280px-Mitsubishi_Outlander_GT_PHEV_NYCD_300J%2C_NYIAS_2022.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "haima-7x-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Haima_7X_IMG001.jpg/1280px-Haima_7X_IMG001.jpg",
    imageCredit: "Ảnh: Zotyefan / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-brio-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/2023_Honda_Brio_RS_%28Indonesia%29_front_view.jpg/1280px-2023_Honda_Brio_RS_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Land_Rover_Defender_130%2C_Auto_2024%2C_Zurich_%28PANA0797%29.jpg/1280px-Land_Rover_Defender_130%2C_Auto_2024%2C_Zurich_%28PANA0797%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/BMW_MINI_5door_COOPER_S_%28F55%29_front.JPG/1280px-BMW_MINI_5door_COOPER_S_%28F55%29_front.JPG",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "honda-civic-2024": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/2022_Honda_Civic_Touring_in_Lunar_Silver_Metallic%2C_Front_Left%2C_05-10-2022.jpg/1280px-2022_Honda_Civic_Touring_in_Lunar_Silver_Metallic%2C_Front_Left%2C_05-10-2022.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Honda Civic (eleventh generation))" },
  "honda-city-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/PIMS_2024_-_Honda_City_1.5_S_with_accessories_front.jpg/1280px-PIMS_2024_-_Honda_City_1.5_S_with_accessories_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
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
  "acura-nsx-2019": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Honda%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1625%29_%28cropped%29.jpg/1280px-Honda%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1625%29_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Honda NSX (second generation))" },
  "bmw-m3-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/BMW_M3_Competition_M_xDrive_%28G80%29_front.jpg/1280px-BMW_M3_Competition_M_xDrive_%28G80%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ford-f150-raptor-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/2021_Ford_F-150_Raptor%2C_front.jpg/1280px-2021_Ford_F-150_Raptor%2C_front.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "land-rover-evoque-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Range_Rover_Evoque_%28L551%29_IMG_2660.jpg/1280px-Range_Rover_Evoque_%28L551%29_IMG_2660.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-hilux-2026": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/2016_Toyota_HiLux_Invincible_D-4D_4WD_2.4_Front.jpg/1280px-2016_Toyota_HiLux_Invincible_D-4D_4WD_2.4_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Hilux)" },
  "toyota-land-cruiser-fj-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Toyota_Land_Cruiser_FJ_VX.jpg/1280px-Toyota_Land_Cruiser_FJ_VX.jpg",
    imageCredit: "Ảnh: TTTNIS / Wikimedia Commons, CC0",
  },
  "bestune-xiaoma-222-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Bestune_Pony_at_the_AITO_Showroom_%282025-10-03%29.jpg/1280px-Bestune_Pony_at_the_AITO_Showroom_%282025-10-03%29.jpg",
    imageCredit: "Ảnh: Wide Awake! / Wikimedia Commons, CC BY 4.0",
  },
  "byd-sealion-5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/2022_BYD_Song_Pro_DM-i_%28front%29.jpg/1280px-2022_BYD_Song_Pro_DM-i_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "byd-m9-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/BYD_Xia_005.jpg/1280px-BYD_Xia_005.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "geely-ex2-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Geely_Xingyuan_001.jpg/1280px-Geely_Xingyuan_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "geely-ex5-em-i-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Geely_Galaxy_Starship_7_001.jpg/1280px-Geely_Galaxy_Starship_7_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "haima-7x-e-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/6/64/Haima_7X_002.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "jaecoo-j5-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Jaecoo_J5_EV_Light_Sea_Green_01.jpg/1280px-Jaecoo_J5_EV_Light_Sea_Green_01.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "kia-carens-clavis-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d8/2025_Kia_Carens_Clavis_HTX_Plus.png",
    imageCredit: "Ảnh: Manish Bhardwaj / Wikimedia Commons, CC BY 4.0",
  },
  "lynk-and-co-900-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Lynk_%26_Co_900_001.jpg/1280px-Lynk_%26_Co_900_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "mg-gt-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/MG_5_II_facelift_001.jpg/1280px-MG_5_II_facelift_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "mg-rx5-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Roewe_RX5_III_001.jpg/1280px-Roewe_RX5_III_001.jpg",
    imageCredit: "Ảnh: Zoerides / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mitsubishi-destinator-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2025_Mitsubishi_Destinator_Ultimate_prototype_spec_%28Indonesia%29_front_view.jpg/1280px-2025_Mitsubishi_Destinator_Ultimate_prototype_spec_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-cayenne-ev-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Porsche_Cayenne_Electric_Turbo_IMG_8941.jpg/1280px-Porsche_Cayenne_Electric_Turbo_IMG_8941.jpg",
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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Newone-GreenSM_VinFast_Minio_Green_03_%28cropped%29.jpg/1280px-Newone-GreenSM_VinFast_Minio_Green_03_%28cropped%29.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-ec-van-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Newone_-_VinFast_EC_Van_Xanh_SM_GSM_004.jpg/1280px-Newone_-_VinFast_EC_Van_Xanh_SM_GSM_004.jpg",
    imageCredit: "Ảnh: Newone / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-herio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/2024_VinFast_VF_5_%28Indonesia%29_front_view.jpg/1280px-2024_VinFast_VF_5_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "vinfast-nerio-green-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/A_VinFast_VF_e34_charging_at_Vincom%2B_K%E1%BB%B3_Anh%2C_H%C3%A0_T%C4%A9nh%2C_Vi%E1%BB%87t_Nam_2023.jpg/1280px-A_VinFast_VF_e34_charging_at_Vincom%2B_K%E1%BB%B3_Anh%2C_H%C3%A0_T%C4%A9nh%2C_Vi%E1%BB%87t_Nam_2023.jpg",
    imageCredit: "Ảnh: Tttrung / Wikimedia Commons, CC0",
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
  "audi-e-tron-gt-concept-2018": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/2021_Audi_e-tron_GT_-_front_right.jpg/1280px-2021_Audi_e-tron_GT_-_front_right.jpg",
    imageCredit: "Ảnh: Ssu / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q3-40-tfsi-quattro-2023-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/2019_Audi_Q3_quattro_S-Line_45_TFSi_front_NYIAS_2019.jpg/1280px-2019_Audi_Q3_quattro_S-Line_45_TFSi_front_NYIAS_2019.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-q5-e-tron-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Audi_Q5_e-tron_008_%28cropped%29.jpg/1280px-Audi_Q5_e-tron_008_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi Q5 e-tron)" },
  "audi-q5-e-tron-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Audi_Q5_e-tron_008_%28cropped%29.jpg/1280px-Audi_Q5_e-tron_008_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi Q5 e-tron)" },
  "audi-q5-45-tfsi-quattro-s-line-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Audi_Q5_2.0_TDI_quattro_S_line_%28GU%29_%E2%80%93_f_13102025.jpg/1280px-Audi_Q5_2.0_TDI_quattro_S_line_%28GU%29_%E2%80%93_f_13102025.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi Q5)" },
  "audi-q8-55-e-tron-quattro-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Audi_Q8_e-tron_IAA_2023_1X7A0616.jpg/1280px-Audi_Q8_e-tron_IAA_2023_1X7A0616.jpg", imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0" },
  "audi-r8-coupe-v10-gt-rwd-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/2018_Audi_R8_Coupe_V10_plus_Front.jpg/1280px-2018_Audi_R8_Coupe_V10_plus_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi R8)" },
  "audi-r8-green-hell-edition-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Audi_R8_V10_Performance_4S_FL_Java_Green_Metallic_%281%29.jpg/1280px-Audi_R8_V10_Performance_4S_FL_Java_Green_Metallic_%281%29.jpg",
    imageCredit: "Ảnh: Damian B Oh / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-r8-v10-rwd-spyder-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/2020_Audi_R8_V10_5.2_Front.jpg/1280px-2020_Audi_R8_V10_5.2_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi R8 (Type 4S))" },
  "audi-rs-e-tron-gt-2022-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Audi_RS_e-tron_GT_quattro_%28front_view%29.jpg/1280px-Audi_RS_e-tron_GT_quattro_%28front_view%29.jpg",
    imageCredit: "Ảnh: Nimda01 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-rs-3-sedan-performance-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Audi_A3_8Y_Sedan_IMG_5936.jpg/1280px-Audi_A3_8Y_Sedan_IMG_5936.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi RS 3)" },
  "audi-rs-3-sedan-performance-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Audi_A3_8Y_Sedan_IMG_5936.jpg/1280px-Audi_A3_8Y_Sedan_IMG_5936.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi RS 3)" },
  "audi-rs-6-avant-gt-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/2019_Audi_RS6_Avant_4.0_Front_End.jpg/1280px-2019_Audi_RS6_Avant_4.0_Front_End.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-rs-6-avant-gt-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/2019_Audi_RS6_Avant_4.0_Front_End.jpg/1280px-2019_Audi_RS6_Avant_4.0_Front_End.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-rs-7-r-abt-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/2018_Audi_A7_S_Line_40_TDi_S-A_2.0.jpg/1280px-2018_Audi_A7_S_Line_40_TDi_S-A_2.0.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Audi RS 7)" },
  "bmw-330i-m-sport-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/BMW_G20%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1393%29.jpg/1280px-BMW_G20%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1393%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-m3-competition-touring-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/BMW_M3_Competition_%28G80%29_IMG_4041.jpg/1280px-BMW_M3_Competition_%28G80%29_IMG_4041.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia BMW M3)" },
  "bmw-m3-competition-touring-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/BMW_M3_Competition_%28G80%29_IMG_4041.jpg/1280px-BMW_M3_Competition_%28G80%29_IMG_4041.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia BMW M3)" },
  "bmw-m340i-xdrive-2020": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/BMW_M340i_xDrive_G20_front_view_in_Brunei.jpg/1280px-BMW_M340i_xDrive_G20_front_view_in_Brunei.jpg",
    imageCredit: "Ảnh: AIMHO'S REBELLION 8490s / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-m4-competition-g82-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/2021_BMW_M4_Competition_Automatic_3.0_Front.jpg/1280px-2021_BMW_M4_Competition_Automatic_3.0_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-m5-touring-g99-phev-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/BMW_M5_Touring_%28G99%29_Washington_DC_Metro_Area%2C_USA.jpg/1280px-BMW_M5_Touring_%28G99%29_Washington_DC_Metro_Area%2C_USA.jpg",
    imageCredit: "Ảnh: OWS Photography / Wikimedia Commons, CC BY 4.0",
  },
  "bmw-x1-sdrive18i-2020": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/2020_BMW_X1_sDrive18i_xLine_Automatic_facelift_1.5_Front.jpg/1280px-2020_BMW_X1_sDrive18i_xLine_Automatic_facelift_1.5_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x3-m40i-xdrive-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/2018_BMW_X3_%28G01%29_M40i_front_4.19.18.jpg/1280px-2018_BMW_X3_%28G01%29_M40i_front_4.19.18.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x5-xdrive40i-lci-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/2020_BMW_X5_G05_xDrive30d_M_Sport%2C_front_right%2C_06-30-2024.jpg/1280px-2020_BMW_X5_G05_xDrive30d_M_Sport%2C_front_right%2C_06-30-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "bmw-x6-xdrive40i-g06-2020": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/BMW_X6_%28front%29.jpg/1280px-BMW_X6_%28front%29.jpg",
    imageCredit: "Ảnh: Oleg Yunakov / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ferrari-296-gtb-phev-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Ferrari_296_GTB_1X7A6377.jpg/1280px-Ferrari_296_GTB_1X7A6377.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ferrari-296-gtb-phev-2022-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Ferrari_296_GTB_1X7A6377.jpg/1280px-Ferrari_296_GTB_1X7A6377.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ferrari-458-italia-2011": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ferrari_458_Italia_maranello_florence.jpg/1280px-Ferrari_458_Italia_maranello_florence.jpg",
    imageCredit: "Ảnh: ravas51 / Wikimedia Commons, CC BY-SA 2.0",
  },
  "ferrari-458-spider-2013": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/2012_Ferrari_458_Spider_HT_front.jpg/1280px-2012_Ferrari_458_Spider_HT_front.jpg",
    imageCredit: "Ảnh: Mr.choppers / Wikimedia Commons, CC BY-SA 3.0",
  },
  "ferrari-488-pista-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Ferrari_488_Pista_Spider_%2849824961177%29.jpg/1280px-Ferrari_488_Pista_Spider_%2849824961177%29.jpg",
    imageCredit: "Ảnh: Alexandre Prevot from Nancy, France / Wikimedia Commons, CC BY-SA 2.0",
  },
  "ferrari-california-v8-2012": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Ferrari_California_at_Mille_Miglia_%282012%29.jpg",
    imageCredit: "Ảnh: paPisc from Bologna / Wikimedia Commons, CC BY-SA 2.0",
  },
  "ferrari-laferrari-2014": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ferrari_LaFerrari_GIMS_2024_1X7A2272.jpg/1280px-Ferrari_LaFerrari_GIMS_2024_1X7A2272.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ferrari-sf90-stradale-phev-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Red_2019_Ferrari_SF90_Stradale_%2848264238897%29_%28cropped%29.jpg/1280px-Red_2019_Ferrari_SF90_Stradale_%2848264238897%29_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Ferrari SF90 Stradale)" },
  "ferrari-sp38-deborah-one-off-2018": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Ferrari_SP38.jpg/1280px-Ferrari_SP38.jpg",
    imageCredit: "Ảnh: Y.Leclercq / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-creta-1-5-cao-cap-2023-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/2022_Hyundai_Creta_%28SU2%29_1.5AT_grey_front_view_in_Brunei.jpg/1280px-2022_Hyundai_Creta_%28SU2%29_1.5AT_grey_front_view_in_Brunei.jpg",
    imageCredit: "Ảnh: AIMHO'S REBELLION 8490s / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-elantra-2-0-cao-cap-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/2024_Hyundai_Elantra_%28facelift%29%2C_front_2.2.24.jpg/1280px-2024_Hyundai_Elantra_%28facelift%29%2C_front_2.2.24.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-elantra-n-2-0t-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/2022_Hyundai_Elantra_N_in_Fiery_Red%2C_Front_Left%2C_04-01-2022.jpg/1280px-2022_Hyundai_Elantra_N_in_Fiery_Red%2C_Front_Left%2C_04-01-2022.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-elantra-n-facelift-2-0t-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/MIAS_2024_-_2024_Hyundai_Elantra_N_%281%29.jpg/1280px-MIAS_2024_-_2024_Hyundai_Elantra_N_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-elantra-n-facelift-2-0t-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/MIAS_2024_-_2024_Hyundai_Elantra_N_%281%29.jpg/1280px-MIAS_2024_-_2024_Hyundai_Elantra_N_%281%29.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-i20-asta-1-2-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/2020_Hyundai_i20_1.5_Asta_%28O%29_Diesel_%28India%29_front_view.png/1280px-2020_Hyundai_i20_1.5_Asta_%28O%29_Diesel_%28India%29_front_view.png",
    imageCredit: "Ảnh: The Drivers Hub / Wikimedia Commons, CC BY 3.0",
  },
  "hyundai-kona-sx2-essential-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2024_Hyundai_Kona%2C_front_NYIAS_2023.jpg/1280px-2024_Hyundai_Kona%2C_front_NYIAS_2023.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-kona-sx2-essential-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2024_Hyundai_Kona%2C_front_NYIAS_2023.jpg/1280px-2024_Hyundai_Kona%2C_front_NYIAS_2023.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-kona-n-line-1-6t-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Hyundai_Kona_N_Line_%28SX2%29_DSC_8250.jpg/1280px-Hyundai_Kona_N_Line_%28SX2%29_DSC_8250.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Hyundai Kona)" },
  "hyundai-lafesta-ev-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Hyundai_Lafesta_EV_001.jpg/1280px-Hyundai_Lafesta_EV_001.jpg", imageCredit: "Ảnh: Jengtingchen / Wikimedia Commons (CC BY-SA 4.0)" },
  "hyundai-mistra-1-8l-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Hyundai_Mistra_II_EV_001.jpg/1280px-Hyundai_Mistra_II_EV_001.jpg", imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons (CC BY-SA 4.0)" },
  "hyundai-mistra-270t-1-5t-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Hyundai_Mistra_II_EV_001.jpg/1280px-Hyundai_Mistra_II_EV_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-mufasa-2-0-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/2023_Hyundai_Mufasa_ix35_NU2_2.0_MPi_White_China_Longyan_Fujian_2026-10-28_001.jpg/1280px-2023_Hyundai_Mufasa_ix35_NU2_2.0_MPi_White_China_Longyan_Fujian_2026-10-28_001.jpg", imageCredit: "Ảnh: Avante2025 / Wikimedia Commons (CC BY 4.0)" },
  "hyundai-mufasa-2-0-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/2023_Hyundai_Mufasa_ix35_NU2_2.0_MPi_White_China_Longyan_Fujian_2026-10-28_001.jpg/1280px-2023_Hyundai_Mufasa_ix35_NU2_2.0_MPi_White_China_Longyan_Fujian_2026-10-28_001.jpg", imageCredit: "Ảnh: Avante2025 / Wikimedia Commons (CC BY 4.0)" },
  "hyundai-santa-fe-tm-2-0t-htrac-2020": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Hyundai_Santa_Fe_TM_%28China%29_001.jpg/1280px-Hyundai_Santa_Fe_TM_%28China%29_001.jpg",
    imageCredit: "Ảnh: Jengtingchen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "hyundai-tucson-l-1-6t-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Hyundai_Tucson_%28NX4%2C_South_Korea%29_front_view.png/1280px-Hyundai_Tucson_%28NX4%2C_South_Korea%29_front_view.png",
    imageCredit: "Ảnh: 융구티비YunKoo Tv / Wikimedia Commons, CC BY 3.0",
  },
  "hyundai-tucson-turbo-hybrid-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_%28NX4%29_1X7A0424.jpg/1280px-Hyundai_Tucson_%28NX4%29_1X7A0424.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-aventador-ultimae-veloce-2023": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/2022_Lamborghini_Aventador_Ultimae_LP780-4.jpg/1280px-2022_Lamborghini_Aventador_Ultimae_LP780-4.jpg",
    imageCredit: "Ảnh: MrWalkr / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-aventador-lp-700-4-2012": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/2015_Lamborghini_Aventador_LP700-4_Pirelli_Edition_6.5_Front.jpg/1280px-2015_Lamborghini_Aventador_LP700-4_Pirelli_Edition_6.5_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-aventador-s-lp-740-4-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/2018_Lamborghini_Aventador_LP740-4_S_6.5_Front.jpg/1280px-2018_Lamborghini_Aventador_LP740-4_S_6.5_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-centenario-lp-770-4-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/2016-03-01_Geneva_Motor_Show_1360.JPG/1280px-2016-03-01_Geneva_Motor_Show_1360.JPG",
    imageCredit: "Ảnh: Norbert Aepli, Switzerland (User:Noebu) / Wikimedia Commons, CC BY 4.0",
  },
  "lamborghini-huracan-evo-awd-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/2019_Lamborghini_Huracan_EVO_LP_640-4_S-A_5.2_Front.jpg/1280px-2019_Lamborghini_Huracan_EVO_LP_640-4_S-A_5.2_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-huracan-evo-rwd-spyder-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/2019_Lamborghini_Huracan_EVO_LP_640-4_S-A_5.2_Front.jpg/1280px-2019_Lamborghini_Huracan_EVO_LP_640-4_S-A_5.2_Front.jpg", imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0" },
  "lamborghini-huracan-evo-spyder-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/2019_Lamborghini_Huracan_EVO_LP_640-4_S-A_5.2_Front.jpg/1280px-2019_Lamborghini_Huracan_EVO_LP_640-4_S-A_5.2_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-huracan-lp-580-2-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/WMC_P_JAIA17_Lamborghini_Hurac%C3%A1n_LP_580-2_RWD_Spyder_1.jpg/1280px-WMC_P_JAIA17_Lamborghini_Hurac%C3%A1n_LP_580-2_RWD_Spyder_1.jpg",
    imageCredit: "Ảnh: Shirley 501JFW / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-invencible-v12-one-off-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/2018_Lamborghini_Aventador_LP740-4_S_6.5_Front.jpg/1280px-2018_Lamborghini_Aventador_LP740-4_S_6.5_Front.jpg", imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0" },
  "lamborghini-sc18-alston-2019": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/2016-03-01_Geneva_Motor_Show_1360.JPG/1280px-2016-03-01_Geneva_Motor_Show_1360.JPG", imageCredit: "Ảnh: Norbert Aepli, Switzerland (User:Noebu) / Wikimedia Commons, CC BY 4.0" },
  "lamborghini-sesto-elemento-2012": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Lamborghini_Sesto_Elemento_%2816107850781%29.jpg/1280px-Lamborghini_Sesto_Elemento_%2816107850781%29.jpg",
    imageCredit: "Ảnh: Jeremy from Sydney, Australia / Wikimedia Commons, CC BY 2.0",
  },
  "lamborghini-temerario-v8-hybrid-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Lamborghini_Temerario_IMG_5361.jpg/1280px-Lamborghini_Temerario_IMG_5361.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-urus-v8-bi-turbo-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Lamborghini_URUS_%281%29.jpg/1280px-Lamborghini_URUS_%281%29.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lamborghini-urus-se-plug-in-hybrid-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Lamborghini_Urus_SE_DSC_8524.jpg/1280px-Lamborghini_Urus_SE_DSC_8524.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Lamborghini Urus)" },
  "lamborghini-urus-se-plug-in-hybrid-2025-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Lamborghini_Urus_SE_DSC_8524.jpg/1280px-Lamborghini_Urus_SE_DSC_8524.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Lamborghini Urus)" },
  "lamborghini-veneno-roadster-2014": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Autoworld_Br%C3%BCssel_152_-_Italian_Car_Passion_-_Lamborghini_Veneno_Roadster.jpg/1280px-Autoworld_Br%C3%BCssel_152_-_Italian_Car_Passion_-_Lamborghini_Veneno_Roadster.jpg",
    imageCredit: "Ảnh: Klaus Nahr / Wikimedia Commons, CC BY-SA 2.0",
  },
  "lamborghini-aventador-v-vorsteiner-2013": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/2015_Lamborghini_Aventador_LP700-4_Pirelli_Edition_6.5_Front.jpg/1280px-2015_Lamborghini_Aventador_LP700-4_Pirelli_Edition_6.5_Front.jpg", imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0" },
  "lamborghini-huracan-evo-vorsteiner-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/2022_Lamborghini_Huracan_EVO_RWD_Spyder_Front_shot.jpg/1280px-2022_Lamborghini_Huracan_EVO_RWD_Spyder_Front_shot.jpg",
    imageCredit: "Ảnh: MrWalkr / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-es-300h-hybrid-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/LEXUS_ES_300h%28XZ10%29_China_%2821%29.jpg/1280px-LEXUS_ES_300h%28XZ10%29_China_%2821%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-gx-550-overtrail-2023-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/2024_Lexus_GX_550_Luxury%2B%2C_front_12.8.24.jpg/1280px-2024_Lexus_GX_550_Luxury%2B%2C_front_12.8.24.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lc-500-v8-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Lexus_LC_500_%28DBA-URZ100-ACUBH%29_front.jpg/1280px-Lexus_LC_500_%28DBA-URZ100-ACUBH%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lc-500-coupe-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Lexus_LC_500_%28DBA-URZ100-ACUBH%29_front.jpg/1280px-Lexus_LC_500_%28DBA-URZ100-ACUBH%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lc-500-artisan-spirits-gt-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/2023_Lexus_LC_500_in_White_Nova_Glass_Flake%2C_front_right.jpg/1280px-2023_Lexus_LC_500_in_White_Nova_Glass_Flake%2C_front_right.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lc-500-convertible-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Lexus_LC_500_Convertible_%285BA-URZ100-AKUBH%29_front.jpg/1280px-Lexus_LC_500_Convertible_%285BA-URZ100-AKUBH%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "lexus-lx-700h-hybrid-vip-2025-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/2023_Lexus_LX_600%2C_front_6.13.24.jpg/1280px-2023_Lexus_LX_600%2C_front_6.13.24.jpg", imageCredit: "Ảnh: Kevauto / Wikimedia Commons (CC BY-SA 4.0)" },
  "lexus-nx-350h-f-sport-hybrid-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Lexus_NX_350h_AWD_%22version_L%22_%286AA-AAZH25-AWXLB%28L%29%29_front_01.jpg/1280px-Lexus_NX_350h_AWD_%22version_L%22_%286AA-AAZH25-AWXLB%28L%29%29_front_01.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-amg-gt-black-series-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Festival_automobile_international_2015_-_Mercedes_AMG_GT_-_003.jpg/1280px-Festival_automobile_international_2015_-_Mercedes_AMG_GT_-_003.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Mercedes-AMG GT)" },
  "mercedes-benz-amg-gt-r-pro-c190-2020": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Mercedes-AMG_GT_R_Pro.jpg/1280px-Mercedes-AMG_GT_R_Pro.jpg",
    imageCredit: "Ảnh: MrWalkr / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-amg-one-hypercar-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Mercedes-AMG_One_at_the_2022_Goodwood_Festival_of_Speed.jpg/1280px-Mercedes-AMG_One_at_the_2022_Goodwood_Festival_of_Speed.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Mercedes-AMG One)" },
  "mercedes-benz-c-300-amg-line-w206-2022-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Mercedes-Benz_C_220d_AVANTGARDE_%28W206%29_front.jpg/1280px-Mercedes-Benz_C_220d_AVANTGARDE_%28W206%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-amg-c-63-coupe-2017": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2016_Mercedes-AMG_C_63_S_Premium_Automatic_Coupe_4.0_Front.jpg/1280px-2016_Mercedes-AMG_C_63_S_Premium_Automatic_Coupe_4.0_Front.jpg", imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0" },
  "mercedes-benz-amg-c-63-s-coupe-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2016_Mercedes-AMG_C_63_S_Premium_Automatic_Coupe_4.0_Front.jpg/1280px-2016_Mercedes-AMG_C_63_S_Premium_Automatic_Coupe_4.0_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-maybach-s-680-4matic-2022-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Mercedes-Maybach_Z223_S680_V12_Obsidian_Black_front.jpg/1280px-Mercedes-Maybach_Z223_S680_V12_Obsidian_Black_front.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "mercedes-benz-amg-s-63-coupe-2018": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Mercedes-Benz_S63_AMG_4MATIC_Coup%C3%A9_%28C217%29_front.JPG/1280px-Mercedes-Benz_S63_AMG_4MATIC_Coup%C3%A9_%28C217%29_front.JPG",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "mercedes-benz-amg-s-65-v12-coupe-2015": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Mercedes-Benz_S65_AMG_Coup%C3%A9_%28C217%29_front.JPG/1280px-Mercedes-Benz_S65_AMG_Coup%C3%A9_%28C217%29_front.JPG",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "porsche-911-carrera-4s-992-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/2025_Porsche_992_Carrera_convertible_DSC_7026_%28cropped%29.jpg/1280px-2025_Porsche_992_Carrera_convertible_DSC_7026_%28cropped%29.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-911-carrera-s-cabriolet-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/2020_Porsche_911_Carrera_S_Automatic_Convertible_3.0_Front.jpg/1280px-2020_Porsche_911_Carrera_S_Automatic_Convertible_3.0_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-918-spyder-weissach-2015": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Porsche_918_Spyder_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%282%29.jpg/1280px-Porsche_918_Spyder_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%282%29.jpg",
    imageCredit: "Ảnh: David Villarreal Fernández / Wikimedia Commons, CC BY-SA 2.0",
  },
  "porsche-918-spyder-collector-edition-2026": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Porsche_918_Spyder_IAA_2013.jpg/1280px-Porsche_918_Spyder_IAA_2013.jpg",
    imageCredit: "Ảnh: Thomas Wolf, www.foto-tw.de / Wikimedia Commons, CC BY-SA 3.0 de",
  },
  "porsche-taycan-4s-electric-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/2020_Porsche_Taycan_4S_79kWh_Front.jpg/1280px-2020_Porsche_Taycan_4S_79kWh_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-taycan-4s-electric-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/2020_Porsche_Taycan_4S_79kWh_Front.jpg/1280px-2020_Porsche_Taycan_4S_79kWh_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "porsche-taycan-turbo-gt-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/2025_Porsche_Taycan_Turbo_GT_-_01.jpg/1280px-2025_Porsche_Taycan_Turbo_GT_-_01.jpg",
    imageCredit: "Ảnh: This picture has been taken by Oleg Yunakov. Contact e-mail: / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ram-1500-trx-6-2-v8-2021": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/2023_Ram_1500_TRX_Havoc_Edition_in_Baja_Yellow_Clearcoat%2C_Front_Left%2C_04-30-2023.jpg/1280px-2023_Ram_1500_TRX_Havoc_Edition_in_Baja_Yellow_Clearcoat%2C_Front_Left%2C_04-30-2023.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "ram-2500-power-wagon-4x4-2024": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/2017_Ram_1500_Express_Crew_Cab%2C_front_left%2C_09-02-2022.jpg/1280px-2017_Ram_1500_Express_Crew_Cab%2C_front_left%2C_09-02-2022.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Ram pickup)" },
  "ram-2500-power-wagon-4x4-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/2017_Ram_1500_Express_Crew_Cab%2C_front_left%2C_09-02-2022.jpg/1280px-2017_Ram_1500_Express_Crew_Cab%2C_front_left%2C_09-02-2022.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Ram pickup)" },
  "ram-3500-heavy-duty-limited-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/2025_RAM_3500_Limited_Longhorn_Crew_Cab%2C_front_NYIAS_2025.jpg/1280px-2025_RAM_3500_Limited_Longhorn_Crew_Cab%2C_front_NYIAS_2025.jpg",
    imageCredit: "Ảnh: Kevauto / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-elroq-ev-85-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/%C5%A0koda_Elroq_Auto_Zuerich_2024_DSC_6550.jpg/1280px-%C5%A0koda_Elroq_Auto_Zuerich_2024_DSC_6550.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-kodiaq-selection-2-0-tsi-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/%C5%A0koda_Kodiaq_II_Auto_Zuerich_2023_1X7A0987.jpg/1280px-%C5%A0koda_Kodiaq_II_Auto_Zuerich_2023_1X7A0987.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-kodiaq-tsi-330-style-2022": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Skoda_Kodiaq_RS_Facelift_Auto_Zuerich_2021_IMG_0187.jpg/1280px-Skoda_Kodiaq_RS_Facelift_Auto_Zuerich_2021_IMG_0187.jpg",
    imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-octavia-combi-rs-2024": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Skoda_Octavia_IV_liftback_%28cropped%29.jpg/1280px-Skoda_Octavia_IV_liftback_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Škoda Octavia)" },
  "skoda-octavia-combi-rs-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Skoda_Octavia_IV_liftback_%28cropped%29.jpg/1280px-Skoda_Octavia_IV_liftback_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Škoda Octavia)" },
  "skoda-octavia-tsi-280-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/2018_Skoda_Octavia_SE_TDi_S-A_1.6_Front.jpg/1280px-2018_Skoda_Octavia_SE_TDi_S-A_1.6_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-peaq-electric-suv-2026": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/%C5%A0koda_Enyaq_IMG_1190.jpg/1280px-%C5%A0koda_Enyaq_IMG_1190.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Škoda Enyaq)" },
  "skoda-superb-sedan-2-0-tsi-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg/1280px-%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-superb-sedan-2-0-tsi-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg/1280px-%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-superb-combi-landk-2024": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg/1280px-%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "skoda-superb-combi-landk-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg/1280px-%C5%A0koda_Superb_IV_Combi_Automesse_Ludwigsburg_2024_IMG_1477.jpg",
    imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-wrx-sti-rowen-rr-2019": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Subaru_WRX_STI_Type_S_%28VAB%29_front.JPG/1280px-Subaru_WRX_STI_Type_S_%28VAB%29_front.JPG",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "subaru-brz-ts-2-4-boxer-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Subaru_BRZ_S_%283BA-ZD8%29_front.jpg/1280px-Subaru_BRZ_S_%283BA-ZD8%29_front.jpg",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC BY-SA 4.0",
  },
  "subaru-wrx-kuhl-vab-gt-2018": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Subaru_WRX_STI_Type_S_%28VA%29_front.JPG/1280px-Subaru_WRX_STI_Type_S_%28VA%29_front.JPG",
    imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons, CC0",
  },
  "subaru-wrx-sportire-widebody-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Subaru_WRX_S4_STI_Sport_EyeSight_%283BA-VAG%29_front.jpg/1280px-Subaru_WRX_S4_STI_Sport_EyeSight_%283BA-VAG%29_front.jpg", imageCredit: "Ảnh: Tokumeigakarinoaoshima / Wikimedia Commons (CC BY-SA 4.0)" },
  "toyota-alphard-2-5-hev-executive-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/2024_Toyota_Alphard_2.5_HEV%2C_front_left%2C_05-24-2024.jpg/1280px-2024_Toyota_Alphard_2.5_HEV%2C_front_left%2C_05-24-2024.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-fortuner-legender-48v-hybrid-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Toyota_Fortuner_4x4_Legender_%28LTD%29_2022.jpg/1280px-Toyota_Fortuner_4x4_Legender_%28LTD%29_2022.jpg",
    imageCredit: "Ảnh: Captainmorlypogi1959 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-innova-cross-zenix-hev-2023-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/2022_Toyota_Kijang_Innova_Zenix_V_%28Indonesia%29_front_view.jpg/1280px-2022_Toyota_Kijang_Innova_Zenix_V_%28Indonesia%29_front_view.jpg",
    imageCredit: "Ảnh: Andra Febrian / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-land-cruiser-prado-250-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2025_Toyota_Land_Cruiser_Prado_250_2.4_Turbo_in_White_Pearl_Mica%2C_front_left.jpg/1280px-2025_Toyota_Land_Cruiser_Prado_250_2.4_Turbo_in_White_Pearl_Mica%2C_front_left.jpg",
    imageCredit: "Ảnh: Ethan Llamas / Wikimedia Commons, CC BY-SA 4.0",
  },
  "toyota-land-cruiser-lc300-vx-r-2024-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/2021_Toyota_Land_Cruiser_300_3.4_ZX_%28Colombia%29_front_view_03.png/1280px-2021_Toyota_Land_Cruiser_300_3.4_ZX_%28Colombia%29_front_view_03.png",
    imageCredit: "Ảnh: Autosdeprimera / Wikimedia Commons, CC BY 3.0",
  },
  "toyota-rav4-prime-phev-e-four-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/2024_Toyota_RAV4_Prime_XSE_Premium_in_Silver_Sky_with_Midnight_Black_roof%2C_front_left.jpg/1280px-2024_Toyota_RAV4_Prime_XSE_Premium_in_Silver_Sky_with_Midnight_Black_roof%2C_front_left.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota RAV4)" },
  "volkswagen-amarok-3-0-v6-tdi-2017": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/2019_Volkswagen_Amarok_Highline_V6_TDi_4MOTION_3.0_Front.jpg/1280px-2019_Volkswagen_Amarok_Highline_V6_TDi_4MOTION_3.0_Front.jpg",
    imageCredit: "Ảnh: Vauxford / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-jetta-gli-2-0-tsi-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/VW_GLI_%28LRM_20250429_173721%29.jpg/1280px-VW_GLI_%28LRM_20250429_173721%29.jpg",
    imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-jetta-sportline-1-5-tsi-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/2025_Volkswagen_Jetta_Trendline_in_Deep_Black_Pearl%2C_front_left%2C_2024-12-31.jpg/1280px-2025_Volkswagen_Jetta_Trendline_in_Deep_Black_Pearl%2C_front_left%2C_2024-12-31.jpg",
    imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volkswagen-passat-limited-edition-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Volkswagen_Passat_NMS_II_IMG_0007.jpg/1280px-Volkswagen_Passat_NMS_II_IMG_0007.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Volkswagen Passat (NMS))" },
  "volkswagen-passat-pro-300tsi-1-5t-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Volkswagen_Passat_Pro_001.jpg/1280px-Volkswagen_Passat_Pro_001.jpg", imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0" },
  "volkswagen-passat-pro-380tsi-2-0t-2025": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Volkswagen_Passat_Pro_001.jpg/1280px-Volkswagen_Passat_Pro_001.jpg",
    imageCredit: "Ảnh: JustAnotherCarDesigner / Wikimedia Commons, CC0",
  },
  "volkswagen-teramont-3-6-v6-highline-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/VW_Teramont_R-Line%2C_Almaty_%28P1180145%29.jpg/1280px-VW_Teramont_R-Line%2C_Almaty_%28P1180145%29.jpg", imageCredit: "Ảnh: Matti Blume / Wikimedia Commons, CC BY-SA 4.0" },
  "volkswagen-teramont-x-530-v6-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/2024_Volkswagen_Atlas_IMG_2146.jpg/1280px-2024_Volkswagen_Atlas_IMG_2146.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Volkswagen Atlas / Teramont)" },
  "volkswagen-tiguan-l-pro-380tsi-r-line-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Volkswagen_Tiguan_Allspace_FL_1X7A0302.jpg/1280px-Volkswagen_Tiguan_Allspace_FL_1X7A0302.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0" },
  "volkswagen-virtus-1-0-tsi-luxury-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/2023_Volkswagen_Virtus_Topline_front_20230520.jpg/1280px-2023_Volkswagen_Virtus_Topline_front_20230520.jpg", imageCredit: "Ảnh: Dairokkan9 / Wikimedia Commons, CC BY-SA 4.0" },
  "volkswagen-xl-sport-v2-concept-2019": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Volkswagen_XL_driver_side.JPG/1280px-Volkswagen_XL_driver_side.JPG", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Volkswagen XL1)" },
  "volvo-s90-ultimate-b6-awd-2024": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/VOLVO_S90_China_%2810%29.jpg/1280px-VOLVO_S90_China_%2810%29.jpg", imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0" },
  "volvo-s90-ultimate-b6-awd-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/VOLVO_S90_China_%2810%29.jpg/1280px-VOLVO_S90_China_%2810%29.jpg", imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0" },
  "volvo-s90-recharge-t8-phev-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/VOLVO_S90_China_%2810%29.jpg/1280px-VOLVO_S90_China_%2810%29.jpg",
    imageCredit: "Ảnh: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0",
  },
  "volvo-v60-cross-country-b5-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/2023_Volvo_V60_Cross_Country_B5_Plus%2C_front_left%2C_02-06-2023.jpg/1280px-2023_Volvo_V60_Cross_Country_B5_Plus%2C_front_left%2C_02-06-2023.jpg", imageCredit: "Ảnh: MercurySable99 / Wikimedia Commons, CC BY-SA 4.0" },
  "volvo-xc60-recharge-t8-ultimate-2025-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Front.jpg/1280px-2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Volvo XC60)" },
  "wuling-mini-ev-macaron-300km-2025-used": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/2021_Wuling_Hongguang_Mini_EV_Macaron_%28front%29.jpg/1280px-2021_Wuling_Hongguang_Mini_EV_Macaron_%28front%29.jpg",
    imageCredit: "Ảnh: User3204 / Wikimedia Commons, CC BY-SA 4.0",
  },
  "audi-rs-5-sportback-2021": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Audi_RS5%2C_Binz_%28P1090702%29.jpg/1280px-Audi_RS5%2C_Binz_%28P1090702%29.jpg", imageCredit: "Ảnh: Matti Blume / Wikimedia Commons (CC BY-SA 4.0)" },
  "audi-rs-7-sportback-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Audi_RS7_C8_at_IAA_2019_IMG_0307.jpg/1280px-Audi_RS7_C8_at_IAA_2019_IMG_0307.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons (CC BY-SA 4.0)" },
  "audi-s5-cabriolet-tfsi-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Audi_S5_Cabriolet_F5_Facelift_IMG_7864.jpg/1280px-Audi_S5_Cabriolet_F5_Facelift_IMG_7864.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons (CC BY-SA 4.0)" },
  "bmw-750li-xdrive-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/2017_BMW_750i_%28G12%29_front_3.23.18.jpg/1280px-2017_BMW_750i_%28G12%29_front_3.23.18.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia BMW 7 Series (G11))" },
  "bmw-m4-competition-xdrive-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/BMW_M4_%28G82%29_IMG_4183.jpg/1280px-BMW_M4_%28G82%29_IMG_4183.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons (CC BY-SA 4.0)" },
  "bmw-m4-competition-xdrive-2025-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/BMW_M4_%28G82%29_IMG_4183.jpg/1280px-BMW_M4_%28G82%29_IMG_4183.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons (CC BY-SA 4.0)" },
  "bmw-m440i-xdrive-gran-coupe-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_IMG_2400.jpg/1280px-2024_BMW_4_Series_Gran_Coup%C3%A9_%28G26%29_IMG_2400.jpg", imageCredit: "Ảnh: Alexander-93 / Wikimedia Commons (CC BY-SA 4.0)" },
  "bmw-m850i-xdrive-gran-coupe-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/2019_BMW_840d_xDrive_Automatic_3.0_Front.jpg/1280px-2019_BMW_840d_xDrive_Automatic_3.0_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia BMW 8 Series (G15))" },
  "ferrari-gtc4lusso-v12-2017": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Ferrari_GTC4Lusso%2C_Paris_Motor_Show_2018%2C_IMG_0651.jpg/1280px-Ferrari_GTC4Lusso%2C_Paris_Motor_Show_2018%2C_IMG_0651.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons (CC BY-SA 4.0)" },
  "hyundai-tucson-plug-in-hybrid-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_%28NX4%29_1X7A0424.jpg/1280px-Hyundai_Tucson_%28NX4%29_1X7A0424.jpg", imageCredit: "Ảnh: Alexander Migl / Wikimedia Commons, CC BY-SA 4.0" },
  "toyota-bz4x-electric-awd-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Toyota_bZ4X_Automesse_Ludwigsburg_2022_1X7A5895.jpg/1280px-Toyota_bZ4X_Automesse_Ludwigsburg_2022_1X7A5895.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota bZ4X)" },
  "toyota-bz4x-electric-awd-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Toyota_bZ4X_Automesse_Ludwigsburg_2022_1X7A5895.jpg/1280px-Toyota_bZ4X_Automesse_Ludwigsburg_2022_1X7A5895.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota bZ4X)" },
  "toyota-harrier-z-hybrid-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/TOYOTA_HARRIER_%28XU80%29_China_%283%29_%28cropped%29.jpg/1280px-TOYOTA_HARRIER_%28XU80%29_China_%283%29_%28cropped%29.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Harrier)" },
  "toyota-hilux-2-8g-4x4-adventure-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/2016_Toyota_HiLux_Invincible_D-4D_4WD_2.4_Front.jpg/1280px-2016_Toyota_HiLux_Invincible_D-4D_4WD_2.4_Front.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Hilux)" },
  "toyota-land-cruiser-250-first-edition-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/J25-Front.jpg/1280px-J25-Front.jpg", imageCredit: "Ảnh: Druusch / Wikimedia Commons (CC BY-SA 4.0)" },
  "volkswagen-arteon-r-line-fastback-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/2018_Volkswagen_Arteon_2.0.jpg/1280px-2018_Volkswagen_Arteon_2.0.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Volkswagen Arteon)" },
  "volvo-v60-recharge-t8-polestar-2024": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Volvo_V60_T8_Recharge_%282024%29_%2853625368926%29.jpg/1280px-Volvo_V60_T8_Recharge_%282024%29_%2853625368926%29.jpg", imageCredit: "Ảnh: Charles from Port Chester, New York / Wikimedia Commons (CC BY 2.0)" },
  "volvo-v60-recharge-t8-polestar-2024-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Volvo_V60_T8_Recharge_%282024%29_%2853625368926%29.jpg/1280px-Volvo_V60_T8_Recharge_%282024%29_%2853625368926%29.jpg", imageCredit: "Ảnh: Charles from Port Chester, New York / Wikimedia Commons (CC BY 2.0)" },
  "toyota-aqua-z-hybrid-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/2017-2021_Toyota_Aqua.jpg/1280px-2017-2021_Toyota_Aqua.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Aqua)" },
  "toyota-avalon-hybrid-limited-2023": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/2019_Toyota_Avalon_XSE_in_Ruby_Flare_Pearl%2C_Front_Right%2C_09-05-2022.jpg/1280px-2019_Toyota_Avalon_XSE_in_Ruby_Flare_Pearl%2C_Front_Right%2C_09-05-2022.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Avalon)" },
  "toyota-avalon-hybrid-limited-2023-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/2019_Toyota_Avalon_XSE_in_Ruby_Flare_Pearl%2C_Front_Right%2C_09-05-2022.jpg/1280px-2019_Toyota_Avalon_XSE_in_Ruby_Flare_Pearl%2C_Front_Right%2C_09-05-2022.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Avalon)" },
  "toyota-camry-2-5hv-xv70-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg/1280px-2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Camry (XV70))" },
  "toyota-camry-2-5-hev-top-xv80-2025": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/2025_Toyota_Camry_Hybrid_SE_Upgrade_AWD_in_Midnight_Black_Metallic%2C_front_right%2C_2024-11-06.jpg/1280px-2025_Toyota_Camry_Hybrid_SE_Upgrade_AWD_in_Midnight_Black_Metallic%2C_front_right%2C_2024-11-06.jpg", imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0" },
  "toyota-camry-2-5-hev-top-xv80-2025-used": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/2025_Toyota_Camry_Hybrid_SE_Upgrade_AWD_in_Midnight_Black_Metallic%2C_front_right%2C_2024-11-06.jpg/1280px-2025_Toyota_Camry_Hybrid_SE_Upgrade_AWD_in_Midnight_Black_Metallic%2C_front_right%2C_2024-11-06.jpg", imageCredit: "Ảnh: Elise240SX / Wikimedia Commons, CC BY-SA 4.0" },
  "toyota-corolla-altis-1-8g-2020": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Toyota_Corolla_Hybrid_%28E210%29_IMG_4338.jpg/1280px-Toyota_Corolla_Hybrid_%28E210%29_IMG_4338.jpg", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Corolla Altis)" },
  "toyota-gr-supra-2-0-turbo-2022": { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2020_Toyota_GR_Supra_%28United_States%29.png/1280px-2020_Toyota_GR_Supra_%28United_States%29.png", imageCredit: "Ảnh: Wikimedia Commons (Wikipedia Toyota Supra)" },
};
