import paneer from "./dishes/paneer.webp";
import dal from "./dishes/dal.webp";
import vegetable from "./dishes/vegetable.webp";
import riceRoti from "./dishes/riceRoti.webp";
import salad from "./dishes/salad.webp";
import sweet from "./dishes/sweet.webp";
import chicken from "./dishes/chicken.webp";

export const DISH_IMAGES = { paneer, dal, vegetable, riceRoti, salad, sweet, chicken } as const;
export type DishKey = keyof typeof DISH_IMAGES;

/** Free-licence photos from Wikimedia Commons, cropped square and resized. Shown on the Menu page. */
export const DISH_CREDITS: { key: DishKey; dish: string; title: string; author: string; licence: string; licenceUrl: string }[] = [
  { key: "paneer", dish: "Paneer", title: "Shahi Paneer garnished with fresh mint.jpg", author: "Om Yadav", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/" },
  { key: "dal", dish: "Dal", title: "Dal Tadka.jpg", author: "Monali.mishra", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { key: "vegetable", dish: "Seasonal vegetable", title: "South Indian Mixed Vegetable Curry.JPG", author: "Miansari66", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  { key: "riceRoti", dish: "Rice and roti", title: "Indian Meal with Roti and Rice - DSCI0006.jpg", author: "Mr Thinktank", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/" },
  { key: "salad", dish: "Salad", title: "Kachumber Salad.JPG", author: "Miansari66", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  { key: "sweet", dish: "Sweet", title: "1 Gulab Jamun Mithai Sweets of India.jpg", author: "Premnath Thirumalaisamy", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/" },
  { key: "chicken", dish: "Chicken curry", title: "Chicken Tikka Masala 1.JPG", author: "Miansari66", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
];

export const commonsUrl = (title: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title.replace(/ /g, "_"))}`;
