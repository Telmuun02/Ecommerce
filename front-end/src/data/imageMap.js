import p_img1 from "../assets/frontend_assets/p_img1.png";
import p_img2_1 from "../assets/frontend_assets/p_img2_1.png";
import p_img3 from "../assets/frontend_assets/p_img3.png";
import p_img4 from "../assets/frontend_assets/p_img4.png";
import p_img5 from "../assets/frontend_assets/p_img5.png";
import p_img6 from "../assets/frontend_assets/p_img6.png";
import p_img7 from "../assets/frontend_assets/p_img7.png";
import p_img8 from "../assets/frontend_assets/p_img8.png";
import p_img9 from "../assets/frontend_assets/p_img9.png";
import p_img10 from "../assets/frontend_assets/p_img10.png";
import p_img11 from "../assets/frontend_assets/p_img11.png";
import p_img12 from "../assets/frontend_assets/p_img12.png";

const imageMap = {
    p_img1,
    p_img2_1,
    p_img3,
    p_img4,
    p_img5,
    p_img6,
    p_img7,
    p_img8,
    p_img9,
    p_img10,
    p_img11,
    p_img12,
};

export const resolveImage = (imageKey) => imageMap[imageKey] || p_img1;

export const normalizeProduct = (product) => ({
    ...product,
    image: resolveImage(product.imageKey),
    desc: product.desc || product.description || "",
});

export default imageMap;
