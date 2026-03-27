const products = [
  {
    name: "Sprint Slide",
    line: "Everyday Range",
    description: "A clean everyday slipper with soft cushioning, sporty lines, and a modern retail-ready finish.",
    colors: "Navy / Sand / Charcoal",
    sizes: "UK 6 - 11",
    gradient: "linear-gradient(135deg, #132f4a, #4f7fa8)"
  },
  {
    name: "Dash Comfort",
    line: "Relaxed Fit",
    description: "Comfort-first construction with a softer footbed, active contrast tones, and a smoother premium profile.",
    colors: "Slate / Stone / Rust",
    sizes: "UK 6 - 12",
    gradient: "linear-gradient(135deg, #8a4f2a, #d18b44)"
  },
  {
    name: "Grip Flow",
    line: "Active Casual",
    description: "Designed for buyers who prefer a bolder sole feel, visible tread character, and a more athletic visual finish.",
    colors: "Indigo / Clay / Black",
    sizes: "UK 7 - 11",
    gradient: "linear-gradient(135deg, #101820, #475f74)"
  },
  {
    name: "Urban Ease",
    line: "Lifestyle",
    description: "A minimal upper and balanced silhouette built for modern retail shelves and daily wear.",
    colors: "Cream / Navy / Walnut",
    sizes: "UK 6 - 10",
    gradient: "linear-gradient(135deg, #a16c3b, #ead0a9)"
  },
  {
    name: "Cloud Step",
    line: "Soft Base",
    description: "A lighter-feel pair for customers who want flexibility, easy wear, smooth comfort, and softer color appeal.",
    colors: "Blue Grey / Peach / Off White",
    sizes: "UK 5 - 10",
    gradient: "linear-gradient(135deg, #7d8fa1, #d4dde5)"
  },
  {
    name: "Trail Home",
    line: "Signature Grip",
    description: "The strongest TREADZ expression with bold stance, deeper tread identity, premium attitude, and standout shelf energy.",
    colors: "Midnight / Burnt Orange / Ash",
    sizes: "UK 7 - 12",
    gradient: "linear-gradient(135deg, #162a42, #ff7a00)"
  }
];

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-visual" style="--card-gradient: ${product.gradient}"></div>
    <span class="tag">${product.line}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <div class="product-meta">
      <span>${product.colors}</span>
      <span>${product.sizes}</span>
    </div>
  `;
  return card;
}

function createCatalogueCard(product) {
  const card = document.createElement("article");
  card.className = "catalogue-card";
  card.innerHTML = `
    <div class="catalogue-visual" style="--card-gradient: ${product.gradient}"></div>
    <span class="tag">${product.line}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <div class="catalogue-meta">
      <span>${product.colors}</span>
      <span>${product.sizes}</span>
    </div>
  `;
  return card;
}

const featuredProducts = document.querySelector("#featured-products");
if (featuredProducts) {
  products.forEach((product) => {
    featuredProducts.appendChild(createProductCard(product));
  });
}

const catalogueGrid = document.querySelector("#catalogue-grid");
if (catalogueGrid) {
  products.forEach((product) => {
    catalogueGrid.appendChild(createCatalogueCard(product));
  });
}

document.querySelectorAll("#current-year").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const menuToggle = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");

if (menuToggle && siteHeader) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteHeader.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const cursorThemes = {
  launch: "radial-gradient(circle, rgba(255, 176, 0, 0.28), rgba(42, 198, 255, 0.18) 45%, transparent 72%)",
  comfort: "radial-gradient(circle, rgba(255, 255, 255, 0.22), rgba(42, 198, 255, 0.16) 45%, transparent 72%)",
  retail: "radial-gradient(circle, rgba(255, 122, 0, 0.22), rgba(255, 206, 126, 0.14) 48%, transparent 72%)"
};

const cursorOrb = document.querySelector(".cursor-orb");
if (cursorOrb && window.matchMedia("(pointer: fine)").matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let orbX = mouseX;
  let orbY = mouseY;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function animateOrb() {
    orbX += (mouseX - orbX) * 0.1;
    orbY += (mouseY - orbY) * 0.1;
    cursorOrb.style.transform = `translate(${orbX - 130}px, ${orbY - 130}px)`;
    requestAnimationFrame(animateOrb);
  }

  animateOrb();
} else if (cursorOrb) {
  cursorOrb.style.display = "none";
}

document.querySelectorAll("[data-tilt]").forEach((card) => {
  const depth = Number(card.dataset.depth || 12);

  card.addEventListener("mousemove", (event) => {
    const bounds = card.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (px - 0.5) * depth;
    const rotateX = (0.5 - py) * depth;

    card.style.transform = `perspective(1600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const bounds = button.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 18;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

const heroFrame = document.querySelector("[data-parallax]");
const heroProduct = document.querySelector(".hero-product-floating");
const heroMark = document.querySelector(".hero-mark-floating");

if (heroFrame && heroProduct && heroMark && window.matchMedia("(pointer: fine)").matches) {
  heroFrame.addEventListener("mousemove", (event) => {
    const bounds = heroFrame.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;

    heroProduct.style.transform = `translate(-50%, -50%) rotate(${px * 10 - 10}deg) translate(${px * 28}px, ${py * 18}px)`;
    heroMark.style.transform = `translate(${px * -14}px, ${py * -12}px)`;
  });

  heroFrame.addEventListener("mouseleave", () => {
    heroProduct.style.transform = "translate(-50%, -50%) rotate(-10deg)";
    heroMark.style.transform = "";
  });
}

const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
  heroVideo.addEventListener("canplay", () => {
    heroVideo.classList.add("is-active");
  });

  heroVideo.addEventListener("error", () => {
    heroVideo.classList.remove("is-active");
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

if (cursorOrb) {
  const themeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const themeName = entry.target.dataset.cursorTheme || "launch";
        cursorOrb.style.background = cursorThemes[themeName] || cursorThemes.launch;
      }
    });
  }, { threshold: 0.45 });

  document.querySelectorAll(".section-theme").forEach((section) => {
    themeObserver.observe(section);
  });
}

const storyAssets = document.querySelectorAll("[data-story-image]");
const storySteps = document.querySelectorAll("[data-story-step]");
const storyLabel = document.querySelector("[data-story-label]");

if (storyAssets.length && storySteps.length && storyLabel) {
  const activateStoryStep = (index) => {
    storyAssets.forEach((asset) => {
      asset.classList.toggle("is-active", Number(asset.dataset.storyImage) === index);
    });

    storySteps.forEach((step) => {
      step.classList.toggle("is-active", Number(step.dataset.storyStep) === index);
    });

    const activeStep = Array.from(storySteps).find((step) => Number(step.dataset.storyStep) === index);
    if (activeStep) {
      storyLabel.textContent = activeStep.dataset.storyText || "";
    }
  };

  const storyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activateStoryStep(Number(entry.target.dataset.storyStep));
      }
    });
  }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });

  storySteps.forEach((step) => {
    storyObserver.observe(step);
  });
}
