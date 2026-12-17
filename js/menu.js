const ARCHEX_PREMIUM_CONFIG = {
    restaurantName: "NOIR ANKARA",
    address: "Remzi Oğuz Arık Mah. Çankaya / Ankara",
    phone: "+90 (312) 444 0185",
    whatsappNumber: "905321234567",
    email: "rezervasyon@noirankara.com",
    wifiName: "NOIR ANKARA",
    wifiPassword: "Ankara2026",
    googleMapsEmbedUrl: "https://www.google.com/maps?q=Cankaya%20Ankara&output=embed",
    googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=NOIR+ANKARA+Cankaya+Ankara",
    complaintWhatsApp: "905326543210",
    lastUpdatedDate: "17.12.2026"
};

const PREMIUM_MENU_ITEMS = [
    {
        name: { tr: "Dana Carpaccio", en: "Beef Carpaccio" },
        desc: { tr: "İnce dilimlenmiş dana, roka, Parmesan ve limon.", en: "Thinly sliced beef, rocket, Parmesan and lemon." },
        category: "Başlangıçlar",
        priceTL: 185,
        image: "./image/beef.jpg"
    },
    {
        name: { tr: "Deniz Mahsullü Makarna", en: "Seafood Pasta" },
        desc: { tr: "Karides, midye, domates ve aromatik otlarla.", en: "Shrimp, mussels, tomatoes and aromatic herbs." },
        category: "Ana Yemekler",
        priceTL: 485,
        image: "./image/basta.jpg"
    },
    {
        name: { tr: "Dana Bonfile", en: "Beef Tenderloin" },
        desc: { tr: "Izgara dana bonfile, patates püresi, karabiber ve mantar sosu.", en: "Grilled beef tenderloin, mashed potatoes, black peppercorn & mushroom sauce." },
        category: "Ana Yemekler",
        priceTL: 695,
        image: "./image/beef.jpg"
    },
    {
        name: { tr: "Trüflü Risotto", en: "Truffle Risotto" },
        desc: { tr: "Parmesan, mantar ve siyah trüf mantarı.", en: "Parmesan, mushrooms and black truffle." },
        category: "Ana Yemekler",
        priceTL: 525,
        image: "./image/Truff.jpg"
    },
    {
        name: { tr: "Şefin Izgara Sunumu", en: "Chef's Grill Selection" },
        desc: { tr: "Şefin seçtiği mevsimlik izgaralar ve sebze garnitürü.", en: "Chef-selected seasonal grilled specialties and vegetables." },
        category: "Ana Yemekler",
        priceTL: 565,
        image: "./image/g4.jpg"
    },
    {
        name: { tr: "Belçika Çikolatalı Pasta", en: "Belgian Chocolate Cake" },
        desc: { tr: "Yoğun Belçika çikolatası, orman meyveleri ve altın yaprak.", en: "Rich Belgian chocolate, forest berries and gold leaf." },
        category: "Tatlılar",
        priceTL: 295,
        image: "./image/deasert.jpg"
    }
];

window.ARCHEX_PREMIUM_CONFIG = ARCHEX_PREMIUM_CONFIG;
window.PREMIUM_MENU_ITEMS = PREMIUM_MENU_ITEMS;

const UI_TRANSLATIONS = {
    tr: {
        navHome:"Ana Sayfa", navAbout:"Hakkımızda", navMenu:"Menü", navGallery:"Galeri", navContact:"İletişim", navReserve:"Rezervasyon",
        heroKicker:"ANKARA'NIN SOFRA SANATI", heroTitle:"Lüksün Zarif Ritmi",
        heroText:"Mevsimle uyumlu lezzetler, seçkin içecekler ve Çankaya'nın sakin atmosferinde unutulmaz bir akşam.",
        heroReserve:"Rezervasyon Yap", heroMenu:"Menüyü İncele",
        aboutKicker:"Hikâyemiz", aboutTitle:"Olağanüstü Sofralar İçin Tutku",
        aboutText:"NOIR ANKARA'da geleneksel teknikleri modern sunumlarla birleştiriyoruz. Yerel ve mevsimlik malzemeler, usta ellerde zarif bir deneyime dönüşüyor.",
        aboutButton:"Mekanı Keşfet", menuKicker:"Şefin Seçkisi", menuTitle:"Menü",
        wifi:"Wi-Fi", reviews:"Google Yorumları", management:"Yönetime Yaz",
        galleryKicker:"Mekânımız", galleryTitle:"Galeriden Kareler",
        whyKicker:"Neden NOIR ANKARA", whyTitle:"Seçkin Bir Deneyim",
        whyOneTitle:"Usta Şefler", whyOneText:"Her tabakta teknik ustalık ve yaratıcı bir yaklaşım.",
        whyTwoTitle:"Zarif Atmosfer", whyTwoText:"Özenle tasarlanmış mekan ve kusursuz servis.",
        whyThreeTitle:"Seçkin Malzemeler", whyThreeText:"Mevsiminde, taze ve özenle seçilmiş ürünler.",
        reviewsKicker:"Misafir Notları", reviewsTitle:"Sizden Gelenler",
        reservationKicker:"Hemen Ayırın", reservationTitle:"Rezervasyon Oluştur",
        submitReservation:"Rezervasyon Talebi Gönder", whatsappReservation:"WhatsApp ile Rezervasyon",
        contactKicker:"İletişim", contactTitle:"Bizi Ziyaret Edin", sendMessage:"Mesaj Gönder",
        kdvNotice:"Tüm fiyatlara KDV dahildir · Kuver veya servis ücreti alınmamaktadır.",
        a4Link:"A4 Fiyat Listesi (PDF)", copyright:"Tüm hakları saklıdır",
        fullWebsite:"Tam Web Sitesi", wifiTitle:"Wi-Fi Bağlantısı", networkName:"Ağ adı", password:"Şifre",
        copyPassword:"Şifreyi Kopyala", managementTitle:"Yönetim ile İletişim",
        managementText:"Özel görüşünüzü doğrudan yönetim ekibine WhatsApp üzerinden gönderebilirsiniz.",
        sendToManagement:"Yönetim WhatsApp'a Gönder",
        nameSurname:"Adınız ve soyadınız", emailAddress:"E-posta adresiniz", phoneNumber:"Telefon numaranız",
        guestCount:"Misafir sayısı", specialRequests:"Özel istekleriniz", yourName:"Adınız", yourMessage:"Mesajınız",
        complaintPlaceholder:"Mesajınızı yazın",
        copied:"Şifre kopyalandı.", reservationReceived:"Rezervasyon talebiniz alınmıştır. En kısa sürede sizinle iletişime geçeceğiz.",
        messageReceived:"Mesajınız alınmıştır. Teşekkür ederiz."
    },
    en: {
        navHome:"Home", navAbout:"About", navMenu:"Menu", navGallery:"Gallery", navContact:"Contact", navReserve:"Reservation",
        heroKicker:"THE ART OF DINING IN ANKARA", heroTitle:"The Elegant Rhythm of Luxury",
        heroText:"Seasonal flavors, curated beverages and an unforgettable evening in Çankaya's serene atmosphere.",
        heroReserve:"Make a Reservation", heroMenu:"Explore the Menu",
        aboutKicker:"Our Story", aboutTitle:"A Passion for Exceptional Tables",
        aboutText:"At NOIR ANKARA, we blend traditional techniques with modern presentation. Local, seasonal ingredients become an elegant experience in expert hands.",
        aboutButton:"Explore the Venue", menuKicker:"Chef's Selection", menuTitle:"Menu",
        wifi:"Wi-Fi", reviews:"Google Reviews", management:"Contact Management",
        galleryKicker:"Our Venue", galleryTitle:"Gallery",
        whyKicker:"Why NOIR ANKARA", whyTitle:"A Distinguished Experience",
        whyOneTitle:"Master Chefs", whyOneText:"Technical mastery and creativity on every plate.",
        whyTwoTitle:"Elegant Atmosphere", whyTwoText:"A carefully designed venue and impeccable service.",
        whyThreeTitle:"Premium Ingredients", whyThreeText:"Fresh, seasonal and carefully selected produce.",
        reviewsKicker:"Guest Notes", reviewsTitle:"What Guests Say",
        reservationKicker:"Reserve Now", reservationTitle:"Make a Reservation",
        submitReservation:"Send Reservation Request", whatsappReservation:"Reserve via WhatsApp",
        contactKicker:"Contact", contactTitle:"Visit Us", sendMessage:"Send Message",
        kdvNotice:"All prices include VAT · No cover or service charge.",
        a4Link:"A4 Price List (PDF)", copyright:"All rights reserved",
        fullWebsite:"Full Website", wifiTitle:"Wi-Fi Connection", networkName:"Network", password:"Password",
        copyPassword:"Copy Password", managementTitle:"Contact Management",
        managementText:"Send your private feedback directly to management via WhatsApp.",
        sendToManagement:"Send to Management on WhatsApp",
        nameSurname:"Full name", emailAddress:"Email address", phoneNumber:"Phone number",
        guestCount:"Number of guests", specialRequests:"Special requests", yourName:"Your name", yourMessage:"Your message",
        complaintPlaceholder:"Write your message",
        copied:"Password copied.", reservationReceived:"Your reservation request has been received. We will contact you shortly.",
        messageReceived:"Your message has been received. Thank you."
    }
};

document.addEventListener("DOMContentLoaded", () => {
    let language = "tr";

    const qrMode = new URLSearchParams(window.location.search).get("qr") === "1";
    if (qrMode) {
        document.body.classList.add("qr-standard-mode");
        const originalHeaderActions = document.querySelector(".header-actions");
        if (originalHeaderActions) originalHeaderActions.style.display = "none";
        const menuLegal = document.querySelector(".menu-legal");
        if (menuLegal) menuLegal.style.display = "none";
    }
    if (!document.querySelector("#food-container")) return;

    const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
    if (heroSlides.length === 3 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        let heroIndex = 0;
        window.setInterval(() => {
            heroSlides[heroIndex].classList.remove("active");
            heroIndex = (heroIndex + 1) % heroSlides.length;
            heroSlides[heroIndex].classList.add("active");
        }, 5500);
    }

    const config = ARCHEX_PREMIUM_CONFIG;
    document.documentElement.lang = language;
    document.querySelector("#contact-address").textContent = config.address;
    document.querySelector("#contact-phone").textContent = config.phone;
    document.querySelector("#contact-phone").href = "tel:+903124440185";
    document.querySelector("#contact-email").textContent = config.email;
    document.querySelector("#contact-email").href = `mailto:${config.email}`;
    document.querySelector("#google-map").src = config.googleMapsEmbedUrl;
    document.querySelector("#google-review-link").href = config.googleReviewUrl;
    document.querySelector("#wifi-name").textContent = config.wifiName;
    document.querySelector("#wifi-password").textContent = config.wifiPassword;

    const whatsappLink = `https://wa.me/${config.whatsappNumber}`;
    document.querySelector("#whatsapp-reservation").href = `${whatsappLink}?text=${encodeURIComponent("Merhaba, NOIR ANKARA'dan rezervasyon yapmak istiyorum.")}`;
    document.querySelector("#floating-whatsapp").href = whatsappLink;

    const complaintText = document.querySelector("#complaint-message");
    const complaintLink = document.querySelector("#complaint-whatsapp");
    function updateComplaintLink() {
        complaintLink.href = `https://wa.me/${config.complaintWhatsApp}?text=${encodeURIComponent(complaintText.value || "Merhaba, yönetim ile iletişime geçmek istiyorum.")}`;
    }
    complaintText.addEventListener("input", updateComplaintLink);
    updateComplaintLink();

    document.querySelector("#last-updated").textContent = `${language === "tr" ? "Son Fiyat Güncelleme" : "Last Price Update"}: ${config.lastUpdatedDate}`;
    document.querySelector("#footer-last-updated").textContent = `${language === "tr" ? "Son Fiyat Güncelleme" : "Last Price Update"}: ${config.lastUpdatedDate}`;
    document.querySelector(".qr-update").textContent = `${language === "tr" ? "Son Fiyat Güncelleme" : "Last Price Update"}: ${config.lastUpdatedDate}`;

    const categories = [
        { tr:"Tümü", en:"All", key:"all" },
        { tr:"Başlangıçlar", en:"Starters", key:"Başlangıçlar" },
        { tr:"Ana Yemekler", en:"Main Courses", key:"Ana Yemekler" },
        { tr:"Tatlılar", en:"Desserts", key:"Tatlılar" }
    ];
    const foodContainer = document.querySelector("#food-container");
    const filtersContainer = document.querySelector(".menu-filters");
    if (!foodContainer || !filtersContainer) return;

    function renderMenu(categoryKey = "all") {
        const items = categoryKey === "all" ? PREMIUM_MENU_ITEMS : PREMIUM_MENU_ITEMS.filter(item => item.category === categoryKey);
        foodContainer.innerHTML = items.map(item => `
            <article class="food-card">
                <img src="${item.image}" alt="${item.name[language]}" loading="lazy">
                <div class="food-info">
                    <h3>${item.name[language]}</h3>
                    <p>${item.desc[language]}</p>
                    <h4>${item.priceTL} TL</h4>
                </div>
            </article>
        `).join("");
    }

    function renderFilters() {
        const active = document.querySelector(".filter-pill.active")?.dataset.category || "all";
        filtersContainer.innerHTML = categories.map(category => `
            <button class="filter-pill${category.key === active ? " active" : ""}" type="button" data-category="${category.key}">
                ${category[language]}
            </button>
        `).join("");
    }

    filtersContainer.addEventListener("click", event => {
        const button = event.target.closest(".filter-pill");
        if (!button) return;
        document.querySelectorAll(".filter-pill").forEach(pill => pill.classList.remove("active"));
        button.classList.add("active");
        renderMenu(button.dataset.category);
    });
    renderFilters();
    renderMenu();

    function applyLanguage(lang) {
        language = lang;
        document.documentElement.lang = lang;
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            if (UI_TRANSLATIONS[lang][key]) element.textContent = UI_TRANSLATIONS[lang][key];
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            if (UI_TRANSLATIONS[lang][key]) element.placeholder = UI_TRANSLATIONS[lang][key];
        });
        document.querySelectorAll(".tr-option").forEach(el => el.style.opacity = lang === "tr" ? "1" : "0.45");
        document.querySelectorAll(".en-option").forEach(el => el.style.opacity = lang === "en" ? "1" : "0.45");
        document.querySelector("#last-updated").textContent = `${lang === "tr" ? "Son Fiyat Güncelleme" : "Last Price Update"}: ${config.lastUpdatedDate}`;
        document.querySelector("#footer-last-updated").textContent = `${lang === "tr" ? "Son Fiyat Güncelleme" : "Last Price Update"}: ${config.lastUpdatedDate}`;
        document.querySelector(".qr-update").textContent = `${lang === "tr" ? "Son Fiyat Güncelleme" : "Last Price Update"}: ${config.lastUpdatedDate}`;
        renderFilters();
        const active = document.querySelector(".filter-pill.active")?.dataset.category || "all";
        renderMenu(active);
    }

    // Build one compact QR language control next to the centered logo.
    if (qrMode) {
        const nav = document.querySelector("nav");
        nav.insertAdjacentHTML("beforeend", '<button class="language-toggle qr-language-toggle" type="button" aria-label="Change language"><strong class="tr-option">TR</strong><span>|</span><strong class="en-option">EN</strong></button>');
        document.querySelector(".qr-language-toggle").addEventListener("click", () => applyLanguage(language === "tr" ? "en" : "tr"));
        document.querySelector("#qr-footer").hidden = false;
    }

    document.querySelectorAll(".language-toggle").forEach((button, index) => {
        if (button.classList.contains("qr-language-toggle")) return;
        button.addEventListener("click", () => applyLanguage(language === "tr" ? "en" : "tr"));
    });

    const menuIcon = document.querySelector(".menu-icon");
    const navMenu = document.querySelector("nav ul");
    menuIcon.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        menuIcon.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll("nav ul li a").forEach(link => link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuIcon.setAttribute("aria-expanded", "false");
    }));

    document.querySelectorAll("form").forEach(form => form.addEventListener("submit", event => {
        event.preventDefault();
        const confirmation = form.querySelector(".form-confirmation");
        if (confirmation) confirmation.textContent = UI_TRANSLATIONS[language][form.id === "reservation-form" ? "reservationReceived" : "messageReceived"];
        form.reset();
    }));

    document.querySelectorAll("[data-modal]").forEach(button => button.addEventListener("click", () => {
        const modal = document.querySelector(`#${button.dataset.modal}`);
        modal.hidden = false;
        modal.querySelector(".modal-card").focus();
    }));
    document.querySelectorAll(".modal-close").forEach(button => button.addEventListener("click", () => button.closest(".modal").hidden = true));
    document.querySelectorAll(".modal").forEach(modal => modal.addEventListener("click", event => {
        if (event.target === modal) modal.hidden = true;
    }));

    document.querySelector("#copy-wifi").addEventListener("click", async () => {
        await navigator.clipboard.writeText(config.wifiPassword);
        document.querySelector("#wifi-modal .modal-status").textContent = UI_TRANSLATIONS[language].copied;
    });

    document.querySelector("#footer-year").textContent = new Date().getFullYear();
    const topBtn = document.querySelector("#topBtn");
    window.addEventListener("scroll", () => {
        topBtn.style.display = window.scrollY > 500 ? "block" : "none";
        document.querySelector("header").style.background = window.scrollY > 50 ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.78)";
    });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
