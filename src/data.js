// Fictional restaurant used for the "Le prix du temps" prototype.
export const restaurant = {
  name: "Trattoria Roma",
  cuisine: "Italien · Pizzas · Pâtes",
  rating: "4,6",
  reviews: "252",
  distance: "1,2 km",
  minOrder: 15,
};

export const MAX_QTY = 10; // per dish

export const CATEGORIES = ["Entrées", "Plats", "Desserts"];

export const dishes = [
  { id: 1, name: "Bruschetta", description: "Pain grillé, tomates fraîches, ail et basilic", price: 6.5, category: "Entrées", emoji: "🍞", tint: "#FDF0D5" },
  { id: 2, name: "Velouté du jour", description: "Soupe maison, demandez la recette du moment", price: 5.0, category: "Entrées", emoji: "🍲", tint: "#FFE7D6" },
  { id: 3, name: "Gambas à l'ail", description: "Gambas sautées au beurre d'ail et vin blanc", price: 9.5, category: "Entrées", emoji: "🦐", tint: "#FFDDD6" },
  { id: 4, name: "Salade César", description: "Romaine, parmesan, croûtons et sauce César", price: 7.0, category: "Entrées", emoji: "🥗", tint: "#E2F3DA" },
  { id: 5, name: "Burger classique", description: "Bœuf, cheddar, salade, tomate et cornichons", price: 14.0, category: "Plats", emoji: "🍔", tint: "#FDF0D5" },
  { id: 6, name: "Saumon grillé", description: "Saumon, beurre citronné et légumes de saison", price: 18.5, category: "Plats", emoji: "🐟", tint: "#FFE0DA" },
  { id: 7, name: "Pizza Margherita", description: "Sauce tomate San Marzano, mozzarella et basilic", price: 13.0, category: "Plats", emoji: "🍕", tint: "#FFE7D6" },
  { id: 8, name: "Risotto aux champignons", description: "Riz arborio, champignons, vin blanc et parmesan", price: 15.0, category: "Plats", emoji: "🍚", tint: "#F3EBDD" },
  { id: 9, name: "Poulet tikka masala", description: "Poulet tendre en sauce tomate crémeuse, riz", price: 16.0, category: "Plats", emoji: "🍛", tint: "#FFEBCF" },
  { id: 10, name: "Fondant au chocolat", description: "Cœur coulant et glace à la vanille", price: 7.5, category: "Desserts", emoji: "🍫", tint: "#EADBD3" },
  { id: 11, name: "Crème brûlée", description: "Crème vanillée et croûte de sucre caramélisé", price: 6.5, category: "Desserts", emoji: "🍮", tint: "#FFF1CC" },
  { id: 12, name: "Tiramisu", description: "Biscuits au café et crème de mascarpone", price: 7.0, category: "Desserts", emoji: "☕", tint: "#EFE3D8" },
];
