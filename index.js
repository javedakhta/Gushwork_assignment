/* ================= STICKY HEADER ================= */

const header = document.querySelector(".main_header");
const nav = document.querySelector(".main-nav");
const mainImage = document.querySelector(".hero__main-img");
let lastScrollY = 0;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > window.innerHeight) {
    header.classList.add("visible");
    const headerHeight = header.offsetHeight;
    if (nav) nav.style.top = headerHeight + "px";
  } else {
    header.classList.remove("visible");
    if (nav) nav.style.top = "0px";
  }
});

/* request quote modal */
function openQuoteModal() {
  document.getElementById("quoteModal").style.display = "flex";
}

function closeQuoteModal() {
  document.getElementById("quoteModal").style.display = "none";
}

// Close if user clicks the dark overlay area
window.onclick = function (event) {
  let modal = document.getElementById("quoteModal");
  if (event.target == modal) {
    closeQuoteModal();
  }
};

/* ================= IMAGE ZOOM ================= */
// Mouse-based zoom (premium UX)

if (mainImage) {
  mainImage.addEventListener("mousemove", (e) => {
    const rect = mainImage.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    mainImage.style.transformOrigin = `${x}% ${y}%`;
    mainImage.style.transform = "scale(1.6)";
  });

  mainImage.addEventListener("mouseleave", () => {
    mainImage.style.transform = "scale(1)";
  });
}

/* ================= FAQ ACCORDION ================= */

const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq__question");

  question.addEventListener("click", () => {
    // close others (accordion behavior)
    faqItems.forEach((i) => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

/* ================= SMALL POLISH ================= */

// Debounce scroll (performance improvement)
function debounce(func, delay = 10) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

// Example usage (optional optimization)
window.addEventListener(
  "scroll",
  debounce(() => {
    // can be used for future scroll effects
  }),
);

function toggleBrochureModal(show) {
  const modal = document.getElementById("brochureModal");
  modal.style.display = show ? "flex" : "none";
}

// Close modal if user clicks outside the white card
window.addEventListener("click", (e) => {
  const modal = document.getElementById("brochureModal");
  if (e.target === modal) toggleBrochureModal(false);
});
