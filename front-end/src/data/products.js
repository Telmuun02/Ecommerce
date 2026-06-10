import { products as assetProducts } from "../assets/frontend_assets/assets";
import { normalizeProduct } from "./imageMap";

const categoryMap = {
  Men: "Хувцас",
  Women: "Хувцас",
  Kids: "Гар урлал",
};

const imageKeys = [
  "p_img1",
  "p_img2_1",
  "p_img3",
  "p_img4",
  "p_img5",
  "p_img6",
  "p_img7",
  "p_img8",
  "p_img9",
  "p_img10",
  "p_img11",
  "p_img12",
];

const products = assetProducts.slice(0, 12).map((item, index) =>
  normalizeProduct({
    id: String(index + 1),
    name: item.name,
    cat: categoryMap[item.category] || "Гоёл",
    price: item.price * 1000,
    imageKey: imageKeys[index],
    desc: item.description,
    tags: [item.category, item.subCategory, ...(item.sizes || [])].slice(0, 3),
  })
);

export default products;
