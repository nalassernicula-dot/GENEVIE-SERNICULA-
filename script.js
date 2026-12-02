// @ts-nocheck
"use strict";

/* ==========================================
   ELEGANCE AVENUE
   FASHION SHOP & RENTAL
   PINK + BROWN LUXURY BOUTIQUE
========================================== */

const $ = id => document.getElementById(id);

const OWNER_USERNAME = "owner";
const OWNER_PASSWORD = "elegance123";

const STORAGE = {
  active: "ea_active_reservations",
  deleted: "ea_deleted_reservations",
  inquiries: "ea_inquiries"
};

let cart = [];
let isOwner = false;

let activeReservations = loadData(STORAGE.active);
let deletedReservations = loadData(STORAGE.deleted);
let inquiries = loadData(STORAGE.inquiries);

/* ==========================================
   PRODUCT COLLECTION
========================================== */

const womenProducts = [
  {
    id: "W01",
    name: "Ivory Bridal Wedding Gown",
    category: "WEDDING",
    color: "Ivory White",
    buy: 18000,
    rent: 2500,
    image: "https://astamr.no/cdn/shop/files/DALL_E2024-02-0623.49.48-Ahigh-qualityphotoofaneatlydry-cleanedbridalgownwithatrain_Brudekjolem_Slep_displayedelegantlyonamannequin.Thebridalgownshould.webp?v=1707269274&width=1445"
  },
  {
    id: "W02",
    name: "Champagne Princess Debut Gown",
    category: "DEBUT",
    color: "Champagne Gold",
    buy: 9500,
    rent: 1800,
    image: "photos.png"
  },
  {
    id: "W03",
    name: "Royal Blue Prom Gown",
    category: "PROM",
    color: "Royal Blue",
    buy: 9000,
    rent: 1700,
    image: "https://45b34e326a4f35914676-5dedd7edfe0801e6413ace18fe1a9ca4.ssl.cf2.rackcdn.com/product-hugerect-3414351-481723-1720560267-2586878744b758c8166880f7abc1714e.720560268_type_hugerect_nid_3414351_uid_481723_2"
  },
  {
    id: "W04",
    name: "Emerald Green Evening Gown",
    category: "FORMAL",
    color: "Emerald Green",
    buy: 8500,
    rent: 1600,
    image: "https://f0df8a599b86cb36b702-f405028f68923ce6dd26f4281e4aeaec.ssl.cf2.rackcdn.com/product-original-3351322-214177-1694321197-9a4e8baf58ddda96598ba9f36b1dc1ff.jpg"
  },
  {
    id: "W05",
    name: "Dusty Rose Debut Dress",
    category: "DEBUT",
    color: "Dusty Rose Pink",
    buy: 8800,
    rent: 1650,
    image: "images.png"
  },
  {
    id: "W06",
    name: "Black Luxury Mermaid Gown",
    category: "FORMAL",
    color: "Classic Black",
    buy: 9200,
    rent: 1750,
    image: "https://di2ponv0v5otw.cloudfront.net/posts/2026/09/24/6ab5d279e625d2cf98fd10bc/l_6ab5d279e625d2cf98fd10bd.jpg"
  }
];

const menProducts = [
  {
    id: "M01",
    name: "Classic Black Wedding Tuxedo",
    category: "WEDDING",
    color: "Classic Black",
    buy: 9000,
    rent: 1800,
    image: "https://www.dolcevesta.com/cdn/shop/files/23048_Black_Tuxedo.webp?v=1717013545&width=1200"
  },
  {
    id: "M02",
    name: "Royal Blue Gentleman Suit",
    category: "FORMAL",
    color: "Royal Blue",
    buy: 7800,
    rent: 1550,
    image: "files.png"
  },
  {
    id: "M03",
    name: "Silver Gray Formal Suit",
    category: "FORMAL",
    color: "Silver Gray",
    buy: 7500,
    rent: 1450,
    image: "https://static.wixstatic.com/media/53b220_ac66fa344ef347d49603817be557d724~mv2.png/v1/fill/w_853%2Ch_1280%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/53b220_ac66fa344ef347d49603817be557d724~mv2.png"
  },
  {
    id: "M04",
    name: "Champagne Groom Suit",
    category: "WEDDING",
    color: "Champagne Cream",
    buy: 8500,
    rent: 1700,
    image: "photo.png"
  },
  {
    id: "M05",
    name: "Burgundy Velvet Tuxedo",
    category: "PROM",
    color: "Burgundy",
    buy: 8200,
    rent: 1650,
    image: "https://cdn03.ciceksepeti.com/cicek/kcm74086101-1/XL/iki-dugme-iki-parca-bordo-erkek-takim-elbise-wessi-kcm74086101-6-5b02a62081c14ff9be58dabf89173639.jpg"
  },
  {
    id: "M06",
    name: "Emerald Green Formal Suit",
    category: "FORMAL",
    color: "Emerald Green",
    buy: 8000,
    rent: 1600,
    image: "https://www.sainly.com/cdn/shop/files/Men_sFormalWeddingWear_14.jpg?v=1704971670"
  }
];

const allProducts = [...womenProducts, ...menProducts];

function getProduct(id) {
  return allProducts.find(product => product.id === id);
}

/* ==========================================
   HELPER FUNCTIONS
========================================== */

function loadData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    alert("Unable to save. Please check your device storage.");
    return false;
  }
}

function refreshData() {
  activeReservations = loadData(STORAGE.active);
  deletedReservations = loadData(STORAGE.deleted);
  inquiries = loadData(STORAGE.inquiries);
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function money(value) {
  return Number(value || 0).toLocaleString("en-PH");
}

function newId() {
  return Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8);
}

function today() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
}

function listen(id, event, callback) {
  const element = $(id);
  if (element) element.addEventListener(event, callback);
}

/* ==========================================
   LOGIN SYSTEM
========================================== */

listen("loginForm", "submit", event => {
  event.preventDefault();

  const username = $("username").value.trim();
  const password = $("password").value;

  if (
    username === OWNER_USERNAME &&
    password === OWNER_PASSWORD
  ) {
    isOwner = true;

    sessionStorage.setItem("ea_logged_in", "true");
    sessionStorage.setItem("ea_is_owner", "true");

    $("loginError").textContent = "";

    openWebsite();
  } else {
    $("loginError").textContent =
      "Incorrect username or password. Please try again.";
  }
});

function openWebsite() {
  $("loginPage")?.classList.add("hidden");
  $("website")?.classList.remove("hidden");

  isOwner =
    sessionStorage.getItem("ea_is_owner") === "true";

  $("dashboardLink")?.classList.toggle("hidden", !isOwner);
  $("dashboard")?.classList.toggle("hidden", !isOwner);

  renderProducts();
  renderCart();
  renderDashboard();
  setDateLimits();
}

function logout() {
  sessionStorage.removeItem("ea_logged_in");
  sessionStorage.removeItem("ea_is_owner");

  isOwner = false;
  cart = [];

  $("website")?.classList.add("hidden");
  $("loginPage")?.classList.remove("hidden");

  $("loginForm")?.reset();
}

listen("logoutBtn", "click", logout);

/* ==========================================
   MOBILE MENU
========================================== */

listen("menuBtn", "click", () => {
  $("navigation")?.classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    $("navigation")?.classList.remove("open");
  });
});

/* ==========================================
   DISPLAY PRODUCTS
========================================== */

function renderProducts() {
  renderCollection(womenProducts, "womenProducts");
  renderCollection(menProducts, "menProducts");

  const select = $("reservationItem");

  if (select) {
    select.innerHTML =
      '<option value="">Select an outfit</option>' +
      allProducts.map(p => `
        <option value="${p.id}">
          ${safe(p.name)}
        </option>
      `).join("");
  }
}

function renderCollection(products, containerId) {
  const container = $(containerId);
  if (!container) return;

  container.innerHTML = products.map(p => `
    <article class="product-card">

      <div class="product-image-wrap">
        <img
          src="${safe(p.image)}"
          alt="${safe(p.name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/500x650/f4e2e5/704b49?text=Fashion+Collection'">

        <span class="category-tag">
          ${safe(p.category)}
        </span>
      </div>

      <div class="product-info">

        <h3>${safe(p.name)}</h3>

        <p>Color: ${safe(p.color)}</p>

        <div class="price-box">
          <p>BUY: <strong>₱${money(p.buy)}</strong></p>
          <p>RENT: <strong>₱${money(p.rent)}</strong></p>
        </div>

        <div class="product-actions">

          <button type="button"
            data-buy="${p.id}">
            BUY
          </button>

          <button type="button"
            data-rent="${p.id}">
            RENT
          </button>

          <button type="button"
            class="add-cart"
            data-add="${p.id}">
            + ADD TO CART
          </button>

        </div>
      </div>
    </article>
  `).join("");
}

/* ==========================================
   PRODUCT BUTTONS
========================================== */

document.querySelectorAll(".product-grid").forEach(grid => {

  grid.addEventListener("click", event => {

    const buy = event.target.closest("[data-buy]");
    const rent = event.target.closest("[data-rent]");
    const add = event.target.closest("[data-add]");

    if (buy) {
      chooseProduct(buy.dataset.buy, "BUY");
    }

    if (rent) {
      chooseProduct(rent.dataset.rent, "RENT");
    }

    if (add) {
      addToCart(add.dataset.add);
    }

  });

});

function chooseProduct(id, type) {
  if ($("reservationItem")) {
    $("reservationItem").value = id;
  }

  if ($("reservationType")) {
    $("reservationType").value = type;
  }

  if ($("reservationQuantity")) {
    $("reservationQuantity").value = 1;
  }

  updateRentalFields();

  $("reservation")?.scrollIntoView({
    behavior: "smooth"
  });
}

/* ==========================================
   SHOPPING CART
========================================== */

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      type: "RENT",
      quantity: 1
    });
  }

  renderCart();

  alert(product.name + " added to your cart!");
}

function renderCart() {
  const container = $("cartItems");
  if (!container) return;

  if (!cart.length) {
    container.innerHTML =
      '<p class="empty-message">Your shopping cart is empty.</p>';
  } else {
    container.innerHTML = cart.map(item => {
      const p = getProduct(item.id);
      if (!p) return "";

      const price = item.type === "BUY" ? p.buy : p.rent;

      return `
        <div class="cart-row">

          <div>
            <h3>${safe(p.name)}</h3>
            <p>${safe(p.color)}</p>
            <p>₱${money(price)} x ${item.quantity}</p>
          </div>

          <div class="cart-controls">

            <select data-cart-type="${p.id}">
              <option value="BUY"
                ${item.type === "BUY" ? "selected" : ""}>
                BUY
              </option>
              <option value="RENT"
                ${item.type === "RENT" ? "selected" : ""}>
                RENT
              </option>
            </select>

            <input type="number"
              min="1"
              max="20"
              value="${item.quantity}"
              data-cart-quantity="${p.id}">

            <button type="button"
              data-remove="${p.id}">
              REMOVE
            </button>

          </div>

        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, item) => {
    const p = getProduct(item.id);
    if (!p) return sum;

    const price = item.type === "BUY" ? p.buy : p.rent;

    return sum + price * item.quantity;
  }, 0);

  $("cartTotal").textContent = money(total);
}

listen("cartItems", "change", event => {
  const typeId = event.target.dataset.cartType;
  const quantityId = event.target.dataset.cartQuantity;

  if (typeId) {
    const item = cart.find(i => i.id === typeId);

    if (item) item.type = event.target.value;

    renderCart();
  }

  if (quantityId) {
    const item = cart.find(i => i.id === quantityId);

    if (item) {
      item.quantity = Math.max(
        1,
        Math.min(20, Number(event.target.value) || 1)
      );
    }

    renderCart();
  }
});

listen("cartItems", "click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  cart = cart.filter(i => i.id !== button.dataset.remove);
  renderCart();
});

/* ==========================================
   CHECKOUT
========================================== */

listen("checkoutBtn", "click", () => {
  if (!cart.length) {
    alert("Your shopping cart is empty!");
    return;
  }

  const first = cart[0];

  $("reservationItem").value = first.id;
  $("reservationType").value = first.type;
  $("reservationQuantity").value = first.quantity;

  $("customerNote").value =
    "Cart order: " +
    cart.map(item => {
      const p = getProduct(item.id);
      return `${p.name} - ${item.type} x ${item.quantity}`;
    }).join("; ");

  updateRentalFields();

  $("reservation")?.scrollIntoView({
    behavior: "smooth"
  });
});

/* ==========================================
   RENTAL DATE REQUIREMENTS
========================================== */

function updateRentalFields() {
  const type = $("reservationType")?.value;
  const hasRental = type === "RENT" ||
    cart.some(item => item.type === "RENT" &&
      $("customerNote")?.value.startsWith("Cart order:"));

  if ($("rentalDate")) {
    $("rentalDate").required = hasRental;
  }

  if ($("returnDate")) {
    $("returnDate").required = hasRental;
  }
}

listen("reservationType", "change", updateRentalFields);

/* ==========================================
   RESERVATION SYSTEM
========================================== */

listen("reservationForm", "submit", event => {
  event.preventDefault();

  const productId = $("reservationItem").value;
  const product = getProduct(productId);

  const type = $("reservationType").value;
  const quantity = Number($("reservationQuantity").value);

  const eventDate = $("eventDate").value;
  const rentalDate = $("rentalDate").value;
  const returnDate = $("returnDate").value;

  if (!product) {
    alert("Please choose an outfit.");
    return;
  }

  if (!["BUY", "RENT"].includes(type)) {
    alert("Please choose BUY or RENT.");
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    alert("Please enter a quantity from 1 to 20.");
    return;
  }

  if (!eventDate || eventDate < today()) {
    alert("Please choose a valid event date.");
    return;
  }

  const fromCart =
    $("customerNote").value.startsWith("Cart order:");

  const items = fromCart
    ? cart.map(item => {
        const p = getProduct(item.id);

        return {
          id: item.id,
          name: p.name,
          type: item.type,
          quantity: item.quantity,
          unitPrice: item.type === "BUY" ? p.buy : p.rent
        };
      })
    : [{
        id: product.id,
        name: product.name,
        type,
        quantity,
        unitPrice: type === "BUY" ? product.buy : product.rent
      }];

  const hasRental = items.some(i => i.type === "RENT");

  if (hasRental) {
    if (!rentalDate || rentalDate < today() ||
        rentalDate > eventDate) {
      alert("Please enter a valid pick-up date.");
      return;
    }

    if (!returnDate || returnDate < eventDate ||
        returnDate < rentalDate) {
      alert("Please enter a valid return date.");
      return;
    }
  }

  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const reservation = {
    id: newId(),

    customer: $("customerName").value.trim(),
    phone: $("customerPhone").value.trim(),
    email: $("customerEmail").value.trim(),
    address: $("customerAddress").value.trim(),

    items,

    item: items.map(i => i.name).join(", "),
    type: items.map(i => i.type).join(", "),

    quantity: items.reduce((sum, i) => sum + i.quantity, 0),

    size: $("customerSize").value,
    event: $("eventName").value,

    eventDate,
    rentalDate: hasRental ? rentalDate : "",
    returnDate: hasRental ? returnDate : "",

    note: $("customerNote").value.trim(),

    total,
    status: "Pending",
    dateCreated: new Date().toLocaleString()
  };

  activeReservations.push(reservation);

  if (!saveData(STORAGE.active, activeReservations)) {
    activeReservations.pop();
    return;
  }

  cart = [];

  renderCart();
  renderDashboard();

  event.target.reset();
  updateRentalFields();
  setDateLimits();

  alert(
    "RESERVATION SUCCESSFUL!\n\n" +
    "Thank you for choosing ELEGANCE AVENUE.\n" +
    "Your reservation is now PENDING.\n" +
    "Please wait for owner confirmation."
  );
});

/* ==========================================
   OWNER DASHBOARD
========================================== */

function renderDashboard() {
  if (!isOwner) return;

  refreshData();

  $("totalOrders").textContent = activeReservations.length;
  $("totalDeleted").textContent = deletedReservations.length;
  $("totalInquiries").textContent = inquiries.length;

  renderActiveReservations();
  renderDeletedReservations();
  renderInquiries();
}

/* ==========================================
   ACTIVE RESERVATIONS
========================================== */

function renderActiveReservations() {
  const container = $("activeReservations");
  if (!container) return;

  if (!activeReservations.length) {
    container.innerHTML =
      '<p class="empty-message">No active reservations yet.</p>';
    return;
  }

  container.innerHTML = activeReservations.map(r => `
    <div class="record">

      <h3>${safe(r.customer)}</h3>

      <p><b>ID:</b> ${safe(r.id)}</p>
      <p><b>Phone:</b> ${safe(r.phone)}</p>
      <p><b>Email:</b> ${safe(r.email)}</p>
      <p><b>Address:</b> ${safe(r.address)}</p>
      <p><b>Outfit:</b> ${safe(r.item)}</p>
      <p><b>Type:</b> ${safe(r.type)}</p>
      <p><b>Quantity:</b> ${safe(r.quantity)}</p>
      <p><b>Size:</b> ${safe(r.size)}</p>
      <p><b>Event:</b> ${safe(r.event)}</p>
      <p><b>Event Date:</b> ${safe(r.eventDate)}</p>
      <p><b>Pick-up:</b> ${safe(r.rentalDate || "N/A")}</p>
      <p><b>Return:</b> ${safe(r.returnDate || "N/A")}</p>
      <p><b>Total:</b> ₱${money(r.total)}</p>
      <p><b>Message:</b> ${safe(r.note)}</p>
      <p><b>Date Submitted:</b> ${safe(r.dateCreated)}</p>

      <label>
        Reservation Status

        <select data-status="${safe(r.id)}">
          ${["Pending", "Confirmed", "Completed", "Cancelled"]
            .map(s => `
              <option value="${s}"
                ${r.status === s ? "selected" : ""}>
                ${s}
              </option>
            `).join("")}
        </select>
      </label>

      <button type="button"
        class="delete-btn"
        data-delete="${safe(r.id)}">
        DELETE RESERVATION
      </button>

    </div>
  `).join("");
}

listen("activeReservations", "change", event => {
  const id = event.target.dataset.status;
  if (!id) return;

  const reservation = activeReservations.find(r => r.id === id);
  if (!reservation) return;

  reservation.status = event.target.value;

  saveData(STORAGE.active, activeReservations);
  renderDashboard();
});

listen("activeReservations", "click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;

  deleteReservation(button.dataset.delete);
});

/* ==========================================
   DELETE RESERVATION
========================================== */

function deleteReservation(id) {
  refreshData();

  const index = activeReservations.findIndex(r => r.id === id);
  if (index === -1) return;

  if (!confirm("Move this reservation to Deleted Reservations?")) {
    return;
  }

  const removed = activeReservations.splice(index, 1)[0];
  deletedReservations.push(removed);

  if (!saveData(STORAGE.active, activeReservations)) {
    activeReservations.push(removed);
    deletedReservations.pop();
    return;
  }

  if (!saveData(STORAGE.deleted, deletedReservations)) {
    deletedReservations.pop();
    activeReservations.push(removed);
    saveData(STORAGE.active, activeReservations);
    return;
  }

  renderDashboard();
  alert("Reservation moved to Recycle Bin.");
}

/* ==========================================
   DELETED RESERVATIONS
========================================== */

function renderDeletedReservations() {
  const container = $("deletedReservations");
  if (!container) return;

  if (!deletedReservations.length) {
    container.innerHTML =
      '<p class="empty-message">Recycle Bin is empty.</p>';
    return;
  }

  container.innerHTML = deletedReservations.map(r => `
    <div class="record">

      <h3>${safe(r.customer)}</h3>
      <p><b>Outfit:</b> ${safe(r.item)}</p>
      <p><b>Event:</b> ${safe(r.event)}</p>
      <p><b>Event Date:</b> ${safe(r.eventDate)}</p>
      <p><b>Phone:</b> ${safe(r.phone)}</p>
      <p><b>Total:</b> ₱${money(r.total)}</p>

      <button type="button"
        class="restore-btn"
        data-restore="${safe(r.id)}">
        RESTORE
      </button>

      <button type="button"
        class="delete-btn"
        data-permanent="${safe(r.id)}">
        PERMANENT DELETE
      </button>

    </div>
  `).join("");
}

listen("deletedReservations", "click", event => {
  const restore = event.target.closest("[data-restore]");
  const permanent = event.target.closest("[data-permanent]");

  if (restore) {
    restoreReservation(restore.dataset.restore);
  }

  if (permanent) {
    permanentDelete(permanent.dataset.permanent);
  }
});

/* ==========================================
   RESTORE RESERVATION
========================================== */

function restoreReservation(id) {
  refreshData();

  const index = deletedReservations.findIndex(r => r.id === id);
  if (index === -1) return;

  const restored = deletedReservations.splice(index, 1)[0];
  activeReservations.push(restored);

  if (!saveData(STORAGE.deleted, deletedReservations)) {
    activeReservations.pop();
    deletedReservations.push(restored);
    return;
  }

  if (!saveData(STORAGE.active, activeReservations)) {
    activeReservations.pop();
    deletedReservations.push(restored);
    saveData(STORAGE.deleted, deletedReservations);
    return;
  }

  renderDashboard();
  alert("Reservation restored successfully!");
}

/* ==========================================
   PERMANENT DELETE
========================================== */

function permanentDelete(id) {
  if (!confirm("Permanently delete this reservation?")) {
    return;
  }

  refreshData();

  const previous = deletedReservations;

  deletedReservations =
    deletedReservations.filter(r => r.id !== id);

  if (!saveData(STORAGE.deleted, deletedReservations)) {
    deletedReservations = previous;
    return;
  }

  renderDashboard();
  alert("Reservation permanently deleted.");
}

/* ==========================================
   CUSTOMER INQUIRIES
========================================== */

listen("inquiryForm", "submit", event => {
  event.preventDefault();

  const inquiry = {
    id: newId(),
    name: $("inquiryName").value.trim(),
    email: $("inquiryEmail").value.trim(),
    subject: $("inquirySubject").value.trim(),
    message: $("inquiryMessage").value.trim(),
    date: new Date().toLocaleString()
  };

  inquiries.push(inquiry);

  if (!saveData(STORAGE.inquiries, inquiries)) {
    inquiries.pop();
    return;
  }

  event.target.reset();

  renderDashboard();

  alert(
    "Thank you for contacting ELEGANCE AVENUE!\n" +
    "Your inquiry has been saved."
  );
});

function renderInquiries() {
  const container = $("inquiryRecords");
  if (!container) return;

  if (!inquiries.length) {
    container.innerHTML =
      '<p class="empty-message">No customer inquiries yet.</p>';
    return;
  }

  container.innerHTML = inquiries.map(i => `
    <div class="record">

      <h3>${safe(i.name)}</h3>
      <p><b>Email:</b> ${safe(i.email)}</p>
      <p><b>Subject:</b> ${safe(i.subject)}</p>
      <p><b>Message:</b> ${safe(i.message)}</p>
      <p><small>${safe(i.date)}</small></p>

    </div>
  `).join("");
}

/* ==========================================
   DATE SETTINGS
========================================== */

function setDateLimits() {
  const minDate = today();

  if ($("eventDate")) $("eventDate").min = minDate;
  if ($("rentalDate")) $("rentalDate").min = minDate;
  if ($("returnDate")) $("returnDate").min = minDate;
}

/* ==========================================
   START WEBSITE
========================================== */
document.addEventListener("DOMContentLoaded", () => {

  setDateLimits();

  if (sessionStorage.getItem("ea_logged_in") === "true") {
    openWebsite();
  }

  console.log(
    "ELEGANCE AVENUE is ready! Pink and Brown Boutique."
  );

});
