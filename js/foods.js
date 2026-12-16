// =====================================================================
// foods.js : petite base d'aliments et de boissons intégrée à l'appli.
// Valeurs MOYENNES ARRONDIES pour 100 g (aliments) ou 100 ml (boissons),
// inspirées de la table Ciqual (ANSES). Vous pouvez corriger un chiffre ici.
// Champs : kcal, protein (protéines g), carbs (glucides g), fat (lipides g),
// portion = portion habituelle proposée en raccourci.
// =====================================================================

const BUILTIN_FOODS = [
 {
  "id": "oeuf-dur",
  "name": "Œuf dur",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 145,
  "protein": 12.7,
  "carbs": 0.6,
  "fat": 10,
  "portion": {
   "label": "1 œuf",
   "g": 55
  }
 },
 {
  "id": "oeuf-au-plat",
  "name": "Œuf au plat",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 180,
  "protein": 13.6,
  "carbs": 0.6,
  "fat": 14,
  "portion": {
   "label": "1 œuf",
   "g": 55
  }
 },
 {
  "id": "oeufs-brouilles",
  "name": "Œufs brouillés",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 165,
  "protein": 11,
  "carbs": 1.5,
  "fat": 13,
  "portion": {
   "label": "2 œufs",
   "g": 120
  }
 },
 {
  "id": "yaourt-nature",
  "name": "Yaourt nature",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 56,
  "protein": 4.3,
  "carbs": 5.5,
  "fat": 1.5,
  "portion": {
   "label": "1 pot",
   "g": 125
  }
 },
 {
  "id": "yaourt-grec",
  "name": "Yaourt grec",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 125,
  "protein": 5,
  "carbs": 4.5,
  "fat": 9.5,
  "portion": {
   "label": "1 pot",
   "g": 150
  }
 },
 {
  "id": "skyr-nature",
  "name": "Skyr nature",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 63,
  "protein": 10.5,
  "carbs": 4,
  "fat": 0.2,
  "portion": {
   "label": "1 pot",
   "g": 150
  }
 },
 {
  "id": "fromage-blanc-0",
  "name": "Fromage blanc 0 %",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 46,
  "protein": 7.5,
  "carbs": 4,
  "fat": 0.1,
  "portion": {
   "label": "1 bol",
   "g": 150
  }
 },
 {
  "id": "fromage-blanc-3",
  "name": "Fromage blanc 3 %",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 75,
  "protein": 7,
  "carbs": 3.6,
  "fat": 3.3,
  "portion": {
   "label": "1 bol",
   "g": 150
  }
 },
 {
  "id": "cottage-cheese",
  "name": "Cottage cheese",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 100,
  "protein": 11,
  "carbs": 3.4,
  "fat": 4.3,
  "portion": {
   "label": "1 pot",
   "g": 200
  }
 },
 {
  "id": "emmental",
  "name": "Emmental",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 380,
  "protein": 28,
  "carbs": 0.5,
  "fat": 29.5,
  "portion": {
   "label": "1 portion",
   "g": 30
  }
 },
 {
  "id": "comte",
  "name": "Comté",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 410,
  "protein": 27,
  "carbs": 0.5,
  "fat": 33,
  "portion": {
   "label": "1 portion",
   "g": 30
  }
 },
 {
  "id": "camembert",
  "name": "Camembert",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 270,
  "protein": 20,
  "carbs": 0.5,
  "fat": 21,
  "portion": {
   "label": "1 portion",
   "g": 30
  }
 },
 {
  "id": "mozzarella",
  "name": "Mozzarella",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 250,
  "protein": 18,
  "carbs": 1,
  "fat": 19,
  "portion": {
   "label": "1 boule",
   "g": 125
  }
 },
 {
  "id": "feta",
  "name": "Feta",
  "cat": "Œufs & laitiers",
  "per": "100g",
  "kcal": 270,
  "protein": 15,
  "carbs": 1,
  "fat": 23,
  "portion": {
   "label": "1 portion",
   "g": 30
  }
 },
 {
  "id": "beurre",
  "name": "Beurre",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 740,
  "protein": 0.7,
  "carbs": 0.6,
  "fat": 82,
  "portion": {
   "label": "1 noisette",
   "g": 10
  }
 },
 {
  "id": "huile-d-olive",
  "name": "Huile d'olive",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 900,
  "protein": 0,
  "carbs": 0,
  "fat": 100,
  "portion": {
   "label": "1 c. à soupe",
   "g": 10
  }
 },
 {
  "id": "vinaigrette",
  "name": "Vinaigrette",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 420,
  "protein": 0.5,
  "carbs": 3,
  "fat": 45,
  "portion": {
   "label": "1 c. à soupe",
   "g": 15
  }
 },
 {
  "id": "mayonnaise",
  "name": "Mayonnaise",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 700,
  "protein": 1.3,
  "carbs": 1,
  "fat": 77,
  "portion": {
   "label": "1 c. à soupe",
   "g": 15
  }
 },
 {
  "id": "creme-fraiche-30",
  "name": "Crème fraîche 30 %",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 290,
  "protein": 2.4,
  "carbs": 3,
  "fat": 30,
  "portion": {
   "label": "2 c. à soupe",
   "g": 30
  }
 },
 {
  "id": "creme-legere-15",
  "name": "Crème légère 15 %",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 160,
  "protein": 2.5,
  "carbs": 4,
  "fat": 15,
  "portion": {
   "label": "2 c. à soupe",
   "g": 30
  }
 },
 {
  "id": "ketchup",
  "name": "Ketchup",
  "cat": "Matières grasses",
  "per": "100g",
  "kcal": 110,
  "protein": 1.3,
  "carbs": 25,
  "fat": 0.2,
  "portion": {
   "label": "1 c. à soupe",
   "g": 15
  }
 },
 {
  "id": "flocons-d-avoine",
  "name": "Flocons d'avoine",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 370,
  "protein": 13.5,
  "carbs": 58.7,
  "fat": 7,
  "portion": {
   "label": "1 portion",
   "g": 40
  }
 },
 {
  "id": "muesli",
  "name": "Muesli",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 370,
  "protein": 9,
  "carbs": 62,
  "fat": 7,
  "portion": {
   "label": "1 bol",
   "g": 50
  }
 },
 {
  "id": "corn-flakes",
  "name": "Corn flakes",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 380,
  "protein": 7.5,
  "carbs": 84,
  "fat": 0.9,
  "portion": {
   "label": "1 bol",
   "g": 30
  }
 },
 {
  "id": "pain-baguette",
  "name": "Pain baguette",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 270,
  "protein": 9,
  "carbs": 55,
  "fat": 1.3,
  "portion": {
   "label": "1/4 baguette",
   "g": 60
  }
 },
 {
  "id": "pain-complet",
  "name": "Pain complet",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 240,
  "protein": 9,
  "carbs": 44,
  "fat": 2.3,
  "portion": {
   "label": "1 tranche",
   "g": 35
  }
 },
 {
  "id": "pain-de-mie",
  "name": "Pain de mie",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 270,
  "protein": 8,
  "carbs": 49,
  "fat": 4.5,
  "portion": {
   "label": "1 tranche",
   "g": 25
  }
 },
 {
  "id": "biscotte",
  "name": "Biscotte",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 400,
  "protein": 11,
  "carbs": 74,
  "fat": 6,
  "portion": {
   "label": "1 biscotte",
   "g": 9
  }
 },
 {
  "id": "galette-de-riz",
  "name": "Galette de riz",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 380,
  "protein": 8,
  "carbs": 80,
  "fat": 3,
  "portion": {
   "label": "1 galette",
   "g": 8
  }
 },
 {
  "id": "croissant",
  "name": "Croissant",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 420,
  "protein": 8,
  "carbs": 45,
  "fat": 22,
  "portion": {
   "label": "1 croissant",
   "g": 55
  }
 },
 {
  "id": "pain-au-chocolat",
  "name": "Pain au chocolat",
  "cat": "Céréales & pains",
  "per": "100g",
  "kcal": 420,
  "protein": 7.5,
  "carbs": 47,
  "fat": 22,
  "portion": {
   "label": "1 pain",
   "g": 65
  }
 },
 {
  "id": "riz-blanc-cuit",
  "name": "Riz blanc cuit",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 140,
  "protein": 2.7,
  "carbs": 31,
  "fat": 0.3,
  "portion": {
   "label": "1 assiette",
   "g": 150
  }
 },
 {
  "id": "riz-complet-cuit",
  "name": "Riz complet cuit",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 145,
  "protein": 3.2,
  "carbs": 30,
  "fat": 1,
  "portion": {
   "label": "1 assiette",
   "g": 150
  }
 },
 {
  "id": "pates-cuites",
  "name": "Pâtes cuites",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 155,
  "protein": 5.5,
  "carbs": 30,
  "fat": 0.9,
  "portion": {
   "label": "1 assiette",
   "g": 200
  }
 },
 {
  "id": "pates-completes-cuites",
  "name": "Pâtes complètes cuites",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 145,
  "protein": 5.8,
  "carbs": 27,
  "fat": 1.2,
  "portion": {
   "label": "1 assiette",
   "g": 200
  }
 },
 {
  "id": "quinoa-cuit",
  "name": "Quinoa cuit",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 130,
  "protein": 4.5,
  "carbs": 22,
  "fat": 2,
  "portion": {
   "label": "1 assiette",
   "g": 150
  }
 },
 {
  "id": "semoule-cuite",
  "name": "Semoule cuite",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 120,
  "protein": 4,
  "carbs": 24,
  "fat": 0.5,
  "portion": {
   "label": "1 assiette",
   "g": 150
  }
 },
 {
  "id": "pommes-de-terre-a-l-eau",
  "name": "Pommes de terre à l'eau",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 80,
  "protein": 2,
  "carbs": 17,
  "fat": 0.1,
  "portion": {
   "label": "1 portion",
   "g": 200
  }
 },
 {
  "id": "puree-de-pommes-de-terre",
  "name": "Purée de pommes de terre",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 100,
  "protein": 2,
  "carbs": 13,
  "fat": 4.2,
  "portion": {
   "label": "1 portion",
   "g": 200
  }
 },
 {
  "id": "frites",
  "name": "Frites",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 280,
  "protein": 3.5,
  "carbs": 35,
  "fat": 14,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "patate-douce-cuite",
  "name": "Patate douce cuite",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 86,
  "protein": 1.6,
  "carbs": 19,
  "fat": 0.1,
  "portion": {
   "label": "1 portion",
   "g": 200
  }
 },
 {
  "id": "lentilles-cuites",
  "name": "Lentilles cuites",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 115,
  "protein": 9,
  "carbs": 17,
  "fat": 0.5,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "pois-chiches-cuits",
  "name": "Pois chiches cuits",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 140,
  "protein": 7.5,
  "carbs": 18,
  "fat": 2.6,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "haricots-rouges-cuits",
  "name": "Haricots rouges cuits",
  "cat": "Féculents",
  "per": "100g",
  "kcal": 120,
  "protein": 9,
  "carbs": 16,
  "fat": 0.5,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "blanc-de-poulet-cuit",
  "name": "Blanc de poulet cuit",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 150,
  "protein": 30,
  "carbs": 0,
  "fat": 3,
  "portion": {
   "label": "1 filet",
   "g": 120
  }
 },
 {
  "id": "cuisse-de-poulet-rotie",
  "name": "Cuisse de poulet rôtie",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 190,
  "protein": 26,
  "carbs": 0,
  "fat": 9.5,
  "portion": {
   "label": "1 cuisse",
   "g": 150
  }
 },
 {
  "id": "escalope-de-dinde-cuite",
  "name": "Escalope de dinde cuite",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 135,
  "protein": 29,
  "carbs": 0,
  "fat": 2,
  "portion": {
   "label": "1 escalope",
   "g": 120
  }
 },
 {
  "id": "steak-hache-5-cuit",
  "name": "Steak haché 5 % cuit",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 170,
  "protein": 26,
  "carbs": 0,
  "fat": 7.5,
  "portion": {
   "label": "1 steak",
   "g": 100
  }
 },
 {
  "id": "steak-hache-15-cuit",
  "name": "Steak haché 15 % cuit",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 240,
  "protein": 24,
  "carbs": 0,
  "fat": 16,
  "portion": {
   "label": "1 steak",
   "g": 100
  }
 },
 {
  "id": "steak-de-boeuf-grille",
  "name": "Steak de bœuf grillé",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 170,
  "protein": 28,
  "carbs": 0,
  "fat": 6.5,
  "portion": {
   "label": "1 steak",
   "g": 150
  }
 },
 {
  "id": "cote-de-porc-grillee",
  "name": "Côte de porc grillée",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 220,
  "protein": 28,
  "carbs": 0,
  "fat": 12,
  "portion": {
   "label": "1 côte",
   "g": 150
  }
 },
 {
  "id": "saucisse-cuite",
  "name": "Saucisse cuite",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 290,
  "protein": 17,
  "carbs": 1,
  "fat": 25,
  "portion": {
   "label": "1 saucisse",
   "g": 100
  }
 },
 {
  "id": "lardons",
  "name": "Lardons",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 300,
  "protein": 15,
  "carbs": 0.5,
  "fat": 27,
  "portion": {
   "label": "1 portion",
   "g": 50
  }
 },
 {
  "id": "jambon-blanc",
  "name": "Jambon blanc",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 115,
  "protein": 20,
  "carbs": 1,
  "fat": 3.5,
  "portion": {
   "label": "1 tranche",
   "g": 40
  }
 },
 {
  "id": "jambon-cru",
  "name": "Jambon cru",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 250,
  "protein": 27,
  "carbs": 0.5,
  "fat": 15,
  "portion": {
   "label": "1 tranche",
   "g": 20
  }
 },
 {
  "id": "saucisson-sec",
  "name": "Saucisson sec",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 420,
  "protein": 25,
  "carbs": 2,
  "fat": 34,
  "portion": {
   "label": "1 portion",
   "g": 30
  }
 },
 {
  "id": "saumon-cuit",
  "name": "Saumon cuit",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 200,
  "protein": 23,
  "carbs": 0,
  "fat": 12,
  "portion": {
   "label": "1 pavé",
   "g": 125
  }
 },
 {
  "id": "saumon-fume",
  "name": "Saumon fumé",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 180,
  "protein": 22,
  "carbs": 0.5,
  "fat": 10,
  "portion": {
   "label": "1 tranche",
   "g": 30
  }
 },
 {
  "id": "cabillaud-cuit",
  "name": "Cabillaud cuit",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 105,
  "protein": 23,
  "carbs": 0,
  "fat": 1,
  "portion": {
   "label": "1 filet",
   "g": 150
  }
 },
 {
  "id": "thon-au-naturel",
  "name": "Thon au naturel",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 115,
  "protein": 26,
  "carbs": 0,
  "fat": 1,
  "portion": {
   "label": "1 boîte",
   "g": 80
  }
 },
 {
  "id": "sardines-a-l-huile",
  "name": "Sardines à l'huile",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 220,
  "protein": 24,
  "carbs": 0,
  "fat": 14,
  "portion": {
   "label": "1 boîte",
   "g": 90
  }
 },
 {
  "id": "crevettes-cuites",
  "name": "Crevettes cuites",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 95,
  "protein": 21,
  "carbs": 0,
  "fat": 1.2,
  "portion": {
   "label": "1 portion",
   "g": 100
  }
 },
 {
  "id": "tofu",
  "name": "Tofu",
  "cat": "Viandes & poissons",
  "per": "100g",
  "kcal": 125,
  "protein": 13,
  "carbs": 2,
  "fat": 7.5,
  "portion": {
   "label": "1 portion",
   "g": 100
  }
 },
 {
  "id": "brocoli-cuit",
  "name": "Brocoli cuit",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 30,
  "protein": 2.4,
  "carbs": 3,
  "fat": 0.4,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "haricots-verts-cuits",
  "name": "Haricots verts cuits",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 30,
  "protein": 2,
  "carbs": 3.5,
  "fat": 0.2,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "carottes-cuites",
  "name": "Carottes cuites",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 22,
  "protein": 0.6,
  "carbs": 4.5,
  "fat": 0.2,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "courgette-cuite",
  "name": "Courgette cuite",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 18,
  "protein": 1,
  "carbs": 2,
  "fat": 0.3,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "epinards-cuits",
  "name": "Épinards cuits",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 25,
  "protein": 3,
  "carbs": 1,
  "fat": 0.5,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "champignons-cuits",
  "name": "Champignons cuits",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 25,
  "protein": 2.5,
  "carbs": 1,
  "fat": 0.5,
  "portion": {
   "label": "1 portion",
   "g": 100
  }
 },
 {
  "id": "petits-pois-cuits",
  "name": "Petits pois cuits",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 70,
  "protein": 5,
  "carbs": 9,
  "fat": 0.4,
  "portion": {
   "label": "1 portion",
   "g": 150
  }
 },
 {
  "id": "mais-doux",
  "name": "Maïs doux",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 95,
  "protein": 3,
  "carbs": 16,
  "fat": 1.5,
  "portion": {
   "label": "1 portion",
   "g": 80
  }
 },
 {
  "id": "ratatouille",
  "name": "Ratatouille",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 60,
  "protein": 1.2,
  "carbs": 5.5,
  "fat": 3.5,
  "portion": {
   "label": "1 portion",
   "g": 200
  }
 },
 {
  "id": "tomate",
  "name": "Tomate",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 19,
  "protein": 0.8,
  "carbs": 3,
  "fat": 0.3,
  "portion": {
   "label": "1 tomate",
   "g": 120
  }
 },
 {
  "id": "salade-verte",
  "name": "Salade verte",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 15,
  "protein": 1.3,
  "carbs": 1.5,
  "fat": 0.2,
  "portion": {
   "label": "1 bol",
   "g": 50
  }
 },
 {
  "id": "concombre",
  "name": "Concombre",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 13,
  "protein": 0.6,
  "carbs": 2.3,
  "fat": 0.1,
  "portion": {
   "label": "1/2 concombre",
   "g": 150
  }
 },
 {
  "id": "poivron",
  "name": "Poivron",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 28,
  "protein": 0.9,
  "carbs": 5,
  "fat": 0.3,
  "portion": {
   "label": "1/2 poivron",
   "g": 80
  }
 },
 {
  "id": "avocat",
  "name": "Avocat",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 200,
  "protein": 1.8,
  "carbs": 1.4,
  "fat": 20,
  "portion": {
   "label": "1/2 avocat",
   "g": 80
  }
 },
 {
  "id": "soupe-de-legumes",
  "name": "Soupe de légumes",
  "cat": "Légumes",
  "per": "100g",
  "kcal": 35,
  "protein": 1,
  "carbs": 5,
  "fat": 1.2,
  "portion": {
   "label": "1 bol",
   "g": 300
  }
 },
 {
  "id": "banane",
  "name": "Banane",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 90,
  "protein": 1.2,
  "carbs": 20,
  "fat": 0.3,
  "portion": {
   "label": "1 banane",
   "g": 120
  }
 },
 {
  "id": "pomme",
  "name": "Pomme",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 53,
  "protein": 0.3,
  "carbs": 11.6,
  "fat": 0.2,
  "portion": {
   "label": "1 pomme",
   "g": 150
  }
 },
 {
  "id": "poire",
  "name": "Poire",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 55,
  "protein": 0.4,
  "carbs": 12,
  "fat": 0.3,
  "portion": {
   "label": "1 poire",
   "g": 150
  }
 },
 {
  "id": "orange",
  "name": "Orange",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 46,
  "protein": 0.9,
  "carbs": 9,
  "fat": 0.2,
  "portion": {
   "label": "1 orange",
   "g": 150
  }
 },
 {
  "id": "clementine",
  "name": "Clémentine",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 47,
  "protein": 0.8,
  "carbs": 10,
  "fat": 0.2,
  "portion": {
   "label": "1 clémentine",
   "g": 70
  }
 },
 {
  "id": "kiwi",
  "name": "Kiwi",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 60,
  "protein": 1.1,
  "carbs": 11,
  "fat": 0.6,
  "portion": {
   "label": "1 kiwi",
   "g": 75
  }
 },
 {
  "id": "fraises",
  "name": "Fraises",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 33,
  "protein": 0.6,
  "carbs": 6,
  "fat": 0.3,
  "portion": {
   "label": "1 barquette",
   "g": 150
  }
 },
 {
  "id": "myrtilles",
  "name": "Myrtilles",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 57,
  "protein": 0.7,
  "carbs": 11,
  "fat": 0.3,
  "portion": {
   "label": "1 poignée",
   "g": 80
  }
 },
 {
  "id": "raisin",
  "name": "Raisin",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 70,
  "protein": 0.7,
  "carbs": 16,
  "fat": 0.2,
  "portion": {
   "label": "1 grappe",
   "g": 125
  }
 },
 {
  "id": "ananas",
  "name": "Ananas",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 52,
  "protein": 0.5,
  "carbs": 11,
  "fat": 0.2,
  "portion": {
   "label": "1 tranche",
   "g": 100
  }
 },
 {
  "id": "compote-sans-sucre-ajoute",
  "name": "Compote sans sucre ajouté",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 55,
  "protein": 0.3,
  "carbs": 12,
  "fat": 0.1,
  "portion": {
   "label": "1 pot",
   "g": 100
  }
 },
 {
  "id": "dattes",
  "name": "Dattes",
  "cat": "Fruits",
  "per": "100g",
  "kcal": 290,
  "protein": 2.2,
  "carbs": 66,
  "fat": 0.3,
  "portion": {
   "label": "3 dattes",
   "g": 25
  }
 },
 {
  "id": "amandes",
  "name": "Amandes",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 610,
  "protein": 25,
  "carbs": 7,
  "fat": 52,
  "portion": {
   "label": "1 poignée",
   "g": 30
  }
 },
 {
  "id": "noix",
  "name": "Noix",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 700,
  "protein": 15,
  "carbs": 7,
  "fat": 65,
  "portion": {
   "label": "1 poignée",
   "g": 30
  }
 },
 {
  "id": "noix-de-cajou",
  "name": "Noix de cajou",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 600,
  "protein": 20,
  "carbs": 27,
  "fat": 46,
  "portion": {
   "label": "1 poignée",
   "g": 30
  }
 },
 {
  "id": "beurre-de-cacahuete",
  "name": "Beurre de cacahuète",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 620,
  "protein": 25,
  "carbs": 15,
  "fat": 50,
  "portion": {
   "label": "1 c. à soupe",
   "g": 15
  }
 },
 {
  "id": "chocolat-noir-70",
  "name": "Chocolat noir 70 %",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 580,
  "protein": 8,
  "carbs": 33,
  "fat": 42,
  "portion": {
   "label": "2 carrés",
   "g": 20
  }
 },
 {
  "id": "chocolat-au-lait",
  "name": "Chocolat au lait",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 550,
  "protein": 7,
  "carbs": 55,
  "fat": 32,
  "portion": {
   "label": "2 carrés",
   "g": 20
  }
 },
 {
  "id": "pate-a-tartiner-chocolat-noisette",
  "name": "Pâte à tartiner chocolat-noisette",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 540,
  "protein": 6,
  "carbs": 57,
  "fat": 31,
  "portion": {
   "label": "1 c. à soupe",
   "g": 15
  }
 },
 {
  "id": "confiture",
  "name": "Confiture",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 250,
  "protein": 0.4,
  "carbs": 61,
  "fat": 0.1,
  "portion": {
   "label": "1 c. à soupe",
   "g": 20
  }
 },
 {
  "id": "miel",
  "name": "Miel",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 320,
  "protein": 0.4,
  "carbs": 80,
  "fat": 0,
  "portion": {
   "label": "1 c. à soupe",
   "g": 15
  }
 },
 {
  "id": "barre-de-cereales",
  "name": "Barre de céréales",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 410,
  "protein": 6,
  "carbs": 65,
  "fat": 13,
  "portion": {
   "label": "1 barre",
   "g": 25
  }
 },
 {
  "id": "biscuits-secs",
  "name": "Biscuits secs",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 440,
  "protein": 7.5,
  "carbs": 75,
  "fat": 12,
  "portion": {
   "label": "4 biscuits",
   "g": 33
  }
 },
 {
  "id": "chips",
  "name": "Chips",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 540,
  "protein": 6,
  "carbs": 50,
  "fat": 34,
  "portion": {
   "label": "1 petit sachet",
   "g": 30
  }
 },
 {
  "id": "whey-proteine-poudre",
  "name": "Whey protéine (poudre)",
  "cat": "Fruits secs & snacks",
  "per": "100g",
  "kcal": 380,
  "protein": 75,
  "carbs": 8,
  "fat": 6,
  "portion": {
   "label": "1 dose",
   "g": 30
  }
 },
 {
  "id": "pizza-margherita",
  "name": "Pizza margherita",
  "cat": "Plats préparés",
  "per": "100g",
  "kcal": 240,
  "protein": 11,
  "carbs": 27,
  "fat": 9.5,
  "portion": {
   "label": "1 pizza",
   "g": 300
  }
 },
 {
  "id": "quiche-lorraine",
  "name": "Quiche lorraine",
  "cat": "Plats préparés",
  "per": "100g",
  "kcal": 270,
  "protein": 9,
  "carbs": 18,
  "fat": 18,
  "portion": {
   "label": "1 part",
   "g": 150
  }
 },
 {
  "id": "lasagnes-bolognaise",
  "name": "Lasagnes bolognaise",
  "cat": "Plats préparés",
  "per": "100g",
  "kcal": 140,
  "protein": 7,
  "carbs": 13,
  "fat": 6.5,
  "portion": {
   "label": "1 part",
   "g": 300
  }
 },
 {
  "id": "hamburger",
  "name": "Hamburger",
  "cat": "Plats préparés",
  "per": "100g",
  "kcal": 250,
  "protein": 13,
  "carbs": 25,
  "fat": 10,
  "portion": {
   "label": "1 burger",
   "g": 200
  }
 },
 {
  "id": "sandwich-jambon-beurre",
  "name": "Sandwich jambon-beurre",
  "cat": "Plats préparés",
  "per": "100g",
  "kcal": 270,
  "protein": 12,
  "carbs": 33,
  "fat": 9.5,
  "portion": {
   "label": "1 sandwich",
   "g": 200
  }
 },
 {
  "id": "sushis-makis",
  "name": "Sushis / makis",
  "cat": "Plats préparés",
  "per": "100g",
  "kcal": 150,
  "protein": 5,
  "carbs": 28,
  "fat": 2,
  "portion": {
   "label": "1 plateau",
   "g": 200
  }
 },
 {
  "id": "glace-vanille",
  "name": "Glace vanille",
  "cat": "Desserts",
  "per": "100g",
  "kcal": 200,
  "protein": 3.5,
  "carbs": 24,
  "fat": 10,
  "portion": {
   "label": "2 boules",
   "g": 60
  }
 },
 {
  "id": "tarte-aux-pommes",
  "name": "Tarte aux pommes",
  "cat": "Desserts",
  "per": "100g",
  "kcal": 260,
  "protein": 3,
  "carbs": 36,
  "fat": 12,
  "portion": {
   "label": "1 part",
   "g": 120
  }
 },
 {
  "id": "mousse-au-chocolat",
  "name": "Mousse au chocolat",
  "cat": "Desserts",
  "per": "100g",
  "kcal": 230,
  "protein": 5,
  "carbs": 25,
  "fat": 12,
  "portion": {
   "label": "1 pot",
   "g": 100
  }
 },
 {
  "id": "creme-dessert-vanille",
  "name": "Crème dessert vanille",
  "cat": "Desserts",
  "per": "100g",
  "kcal": 120,
  "protein": 3,
  "carbs": 19,
  "fat": 3,
  "portion": {
   "label": "1 pot",
   "g": 125
  }
 }
];

const BUILTIN_DRINKS = [
 {
  "id": "eau",
  "name": "Eau",
  "kcal": 0,
  "protein": 0,
  "carbs": 0,
  "fat": 0,
  "sizes": [
   250,
   330,
   500,
   750
  ]
 },
 {
  "id": "eau-petillante",
  "name": "Eau pétillante",
  "kcal": 0,
  "protein": 0,
  "carbs": 0,
  "fat": 0,
  "sizes": [
   250,
   330,
   500,
   750
  ]
 },
 {
  "id": "cafe-noir",
  "name": "Café noir",
  "kcal": 2,
  "protein": 0.1,
  "carbs": 0,
  "fat": 0,
  "sizes": [
   40,
   100,
   150,
   250
  ]
 },
 {
  "id": "cafe-au-lait",
  "name": "Café au lait",
  "kcal": 25,
  "protein": 1.6,
  "carbs": 2.5,
  "fat": 0.8,
  "sizes": [
   150,
   250,
   330,
   100
  ]
 },
 {
  "id": "the-tisane",
  "name": "Thé / tisane",
  "kcal": 1,
  "protein": 0,
  "carbs": 0.2,
  "fat": 0,
  "sizes": [
   250,
   330,
   200,
   500
  ]
 },
 {
  "id": "lait-demi-ecreme",
  "name": "Lait demi-écrémé",
  "kcal": 46,
  "protein": 3.3,
  "carbs": 4.8,
  "fat": 1.6,
  "sizes": [
   200,
   250,
   150,
   300
  ]
 },
 {
  "id": "lait-entier",
  "name": "Lait entier",
  "kcal": 64,
  "protein": 3.2,
  "carbs": 4.7,
  "fat": 3.6,
  "sizes": [
   200,
   250,
   150,
   300
  ]
 },
 {
  "id": "boisson-soja",
  "name": "Boisson soja",
  "kcal": 39,
  "protein": 3.3,
  "carbs": 2,
  "fat": 1.9,
  "sizes": [
   200,
   250,
   150,
   300
  ]
 },
 {
  "id": "chocolat-chaud",
  "name": "Chocolat chaud",
  "kcal": 80,
  "protein": 3.2,
  "carbs": 11,
  "fat": 2.5,
  "sizes": [
   250,
   200,
   330,
   150
  ]
 },
 {
  "id": "jus-d-orange",
  "name": "Jus d'orange",
  "kcal": 45,
  "protein": 0.7,
  "carbs": 9.5,
  "fat": 0.1,
  "sizes": [
   200,
   250,
   330,
   150
  ]
 },
 {
  "id": "smoothie",
  "name": "Smoothie",
  "kcal": 55,
  "protein": 0.6,
  "carbs": 12,
  "fat": 0.3,
  "sizes": [
   250,
   330,
   200,
   500
  ]
 },
 {
  "id": "soda",
  "name": "Soda",
  "kcal": 42,
  "protein": 0,
  "carbs": 10.6,
  "fat": 0,
  "sizes": [
   330,
   500,
   250,
   200
  ]
 },
 {
  "id": "soda-zero",
  "name": "Soda zéro",
  "kcal": 0.4,
  "protein": 0,
  "carbs": 0,
  "fat": 0,
  "sizes": [
   330,
   500,
   250,
   200
  ]
 },
 {
  "id": "boisson-energisante",
  "name": "Boisson énergisante",
  "kcal": 45,
  "protein": 0,
  "carbs": 11,
  "fat": 0,
  "sizes": [
   250,
   500,
   330,
   355
  ]
 },
 {
  "id": "shake-proteine",
  "name": "Shake protéiné",
  "kcal": 70,
  "protein": 8,
  "carbs": 6,
  "fat": 1.3,
  "sizes": [
   250,
   330,
   500,
   200
  ]
 },
 {
  "id": "biere",
  "name": "Bière",
  "kcal": 40,
  "protein": 0.3,
  "carbs": 3,
  "fat": 0,
  "sizes": [
   250,
   330,
   500,
   440
  ]
 },
 {
  "id": "biere-sans-alcool",
  "name": "Bière sans alcool",
  "kcal": 25,
  "protein": 0.3,
  "carbs": 5,
  "fat": 0,
  "sizes": [
   250,
   330,
   500,
   440
  ]
 },
 {
  "id": "vin-rouge",
  "name": "Vin rouge",
  "kcal": 80,
  "protein": 0.1,
  "carbs": 2.6,
  "fat": 0,
  "sizes": [
   125,
   150,
   100,
   200
  ]
 },
 {
  "id": "vin-blanc",
  "name": "Vin blanc",
  "kcal": 75,
  "protein": 0.1,
  "carbs": 1,
  "fat": 0,
  "sizes": [
   125,
   150,
   100,
   200
  ]
 }
];

// Suggestions de départ pour chaque repas, avant que l'appli
// apprenne vos habitudes (ensuite : favoris puis les plus utilisés)
const DEFAULT_FAVS = {
  "petit-dej":      ["flocons-d-avoine", "oeuf-dur", "yaourt-nature", "pain-complet"],
  "collation":      ["banane", "pomme", "amandes", "skyr-nature"],
  "midi":           ["blanc-de-poulet-cuit", "riz-blanc-cuit", "pates-cuites", "haricots-verts-cuits"],
  "soir":           ["saumon-cuit", "pommes-de-terre-a-l-eau", "brocoli-cuit", "steak-hache-5-cuit"],
  "collation-soir": ["fromage-blanc-0", "yaourt-nature", "pomme", "chocolat-noir-70"],
};
