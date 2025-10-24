const WHATSAPP_NUMBER = "919908875950";

const products = [
  {
    title: "Glass Frame 8 X 12",
    price: 500,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761226235/Gemini_Generated_Image_qer97sqer97sqer9_eepdcp.png",
  },
  {
    title: "Glass Frames 10 X 15",
    price: 900,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761224701/Gemini_Generated_Image_j2f0lpj2f0lpj2f0_ymn8nr.png",
  },
  {
    title: "Glass Frames 12 X 18",
    price: 1300,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761223325/Gemini_Generated_Image_vkh9ocvkh9ocvkh9_xclrkt.png",
  },
  {
    title: "Frames 16 X 24",
    price: 2500,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761272148/1761271274688_ynodom.png",
  },
  {
    title: "Frame 20 X 30",
    price: 3000,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761288983/Gemini_Generated_Image_mldxiimldxiimldx_rrzqal.png",
  },
  {
    title: "Magic Photo Cup",
    price: 600,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761289280/Gemini_Generated_Image_6dnpsq6dnpsq6dnp_fqrhpu.png",
  },
  {
    title: "Normal Photo Cup",
    price: 300,
    img: "https://res.cloudinary.com/dqupf98oh/image/upload/v1761289508/Gemini_Generated_Image_4h4hnu4h4hnu4h4h_ddvyxx.png",
  },
];

function renderProducts() {
  const container = document.getElementById("products");
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h3>${p.title}</h3>
      <div class="price">₹${p.price}</div>
      <button class="btn-order" onclick="orderProduct('${p.title}', ${p.price})">
        Order
      </button>
    `;

    container.appendChild(card);
  });
}

function orderProduct(title, price) {
  const message = `Hi, I'd like to order: ${title} (₹${price}) from RR-XEROX & GIFT ARTICLES.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
  window.open(url, "_blank");
}

document.getElementById("yr").textContent = new Date().getFullYear();
renderProducts();
