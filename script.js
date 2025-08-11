// Global variables
let currentLanguage = localStorage.getItem("language") || "uz"
let currentTheme = "light"

// COMPLETE Language translations for ALL pages
const translations = {
  uz: {
    // Page titles
    "page-title": "Madiyev Salon - Professional Depilatsiya va Manikyur Xizmatlari",
    "services-title-page": "Xizmatlar - Madiyev Salon",
    "masters-title-page": "Mutaxassislar - Madiyev Salon",
    "booking-title-page": "Bron qilish - Madiyev Salon",
    "contact-title-page": "Kontakt - Madiyev Salon",
    "gallery-title-page": "Galereya - Madiyev Salon",

    // Navigation
    "nav-home": "Bosh sahifa",
    "nav-services": "Xizmatlar",
    "nav-masters": "Mutaxassislar",
    "nav-gallery": "Galereya",
    "nav-booking": "Bron qilish",
    "nav-contact": "Kontakt",

    // Hero section
    "hero-title": "Professional Depilatsiya va Manikyur Xizmatlari",
    "hero-subtitle": "Zamonaviy texnologiyalar, professional mutaxassislar va maksimal qulaylik",
    "hero-book": "Bron qilish",
    "hero-services": "Xizmatlar",

    // Stats
    "stat-clients": "Mamnun mijozlar",
    "stat-experience": "Yillik tajriba",
    "stat-services": "Xizmat turlari",

    // Page headers
    "services-page-title": "Bizning Xizmatlar",
    "services-page-subtitle": "Professional depilatsiya, manikyur va pedikyur xizmatlari",
    "masters-page-title": "Bizning Mutaxassislar",
    "masters-page-subtitle": "Professional va tajribali mutaxassislar bilan tanishing",
    "booking-page-title": "Bron Qilish",
    "booking-page-subtitle": "Qulay vaqtda professional xizmat olish uchun bron qiling",
    "contact-page-title": "Kontakt",
    "contact-page-subtitle": "Biz bilan bog'laning va savollaringizni bering",
    "gallery-page-title": "Bizning Ishlar",
    "gallery-page-subtitle": "Professional xizmatlarimizning natijalarini ko'ring",

    // Services
    "category-all": "Barchasi",
    "category-depilation": "Depilatsiya",
    "category-manicure": "Manikyur",
    "category-pedicure": "Pedikyur",

    // Service names
    "service-legs": "Oyoq Depilatsiyasi",
    "service-arms": "Qo'l Depilatsiyasi",
    "service-face": "Yuz Depilatsiyasi",
    "service-bikini": "Bikini Depilatsiya",
    "service-manicure": "Manikyur",
    "service-pedicure": "Pedikyur",

    // Service details
    "legs-full": "To'liq oyoq",
    "legs-half": "Yarim oyoq",
    "arms-full": "To'liq qo'l",
    "face-eyebrows": "Qosh shakllantirish",
    "bikini-classic": "Klassik bikini",
    "manicure-classic": "Klassik manikyur",
    "manicure-gel": "Gel-lak manikyur",
    "pedicure-classic": "Klassik pedikyur",
    "pedicure-spa": "Spa pedikyur",

    // Badges
    "badge-popular": "Mashhur",
    "badge-new": "Yangi",
    "badge-premium": "Premium",

    // Masters
    "master-dilbar": "Dilbar Madiyeva",
    "master-madina": "Madina Mavlyanova",
    "master-depilation": "Depilatsiya Mutaxassisi",
    "master-nails": "Manikyur & Pedikyur Mutaxassisi",
    "experience-3": "3 yillik tajriba",
    "experience-4": "4 yillik tajriba",

    // Booking
    "booking-why-title": "Nima uchun bizni tanlash kerak?",
    "booking-feature-1": "Professional mutaxassislar",
    "booking-feature-2": "Zamonaviy texnologiyalar",
    "booking-feature-3": "Steril va xavfsiz muhit",

    // Form
    "form-title": "Bron qilish",
    "form-subtitle": "Ma'lumotlaringizni to'ldiring",
    "form-name": "Ismingiz *",
    "form-phone": "Telefon raqam *",
    "form-service": "Xizmat turi *",
    "form-submit": "Bron qilish",

    // Contact
    "contact-address-title": "Manzil",
    "contact-address": "Toshkent Shahar, Mirzo Ulug'bek tumani, Buyuk Ipak Yo'li 103-uy",
    "contact-phone-title": "Telefon",
    "contact-hours-title": "Ish vaqti",
    "contact-hours": "Dushanba - Yakshanba: 09:00 - 19:00",

    // Footer
    "footer-description": "Professional depilatsiya, manikyur va pedikyur xizmatlari. Sifat va maxfiylik kafolati.",
    "footer-links": "Tezkor havolalar",
    "footer-services": "Xizmatlar",
    "footer-copyright": "© 2024 Madiyev Salon. Barcha huquqlar himoyalangan.",

    // About section
    "about-title": "Madiyev Salon Haqida",
    "about-description":
      "Bizning salon - bu professional depilatsiya, manikyur va pedikyur xizmatlarini taklif etuvchi zamonaviy go'zallik markazi. Biz har bir mijozga individual yondashuv va yuqori sifatli xizmat ko'rsatishga e'tibor beramiz.",
    "about-btn": "Mutaxassislar bilan tanishing",

    // Quick services
    "quick-depilation-title": "Depilatsiya",
    "quick-depilation-desc": "Dilbar Madiyeva - Professional depilatsiya mutaxassisi",
    "quick-manicure-title": "Manikyur",
    "quick-manicure-desc": "Madina Mavlyanova - Manikyur va pedikyur mutaxassisi",
    "btn-details": "Batafsil",

    // FAQ
    "faq-title": "Tez-tez so'raladigan savollar",
    "faq-q1": "Bron qilish qanday amalga oshiriladi?",
    "faq-a1":
      "Bron qilish uchun saytdagi \"Bron qilish\" bo'limiga o'ting yoki to'g'ridan-to'g'ri @MaDiNa273 Telegram kanaliga yozing. Telefon orqali ham bog'lanishingiz mumkin.",
    "faq-q2": "Narxlar qancha?",
    "faq-a2":
      "Narxlar xizmat turiga qarab farq qiladi. Depilatsiya 15,000 dan 120,000 so'mgacha, manikyur 50,000 dan 90,000 so'mgacha. Batafsil narxlar \"Xizmatlar\" bo'limida.",

    // Gallery
    "filter-all": "Barchasi",
    "filter-depilation": "Depilatsiya",
    "filter-manicure": "Manikyur",
    "filter-pedicure": "Pedikyur",

    // Testimonials
    "testimonials-title": "Mijozlar fikri",
    "testimonial-1": "Dilbar opa juda professional! Hech qanday og'riq his qilmadim. Natija ajoyib!",
    "testimonial-2": "Madina opaning qo'llari oltin! Manikyurim har doim mukammal chiqadi. Rahmat!",
    "testimonial-3": "Eng yaxshi salon! Ikkala mutaxassis ham juda mehribon va professional.",
  },

  ru: {
    // Page titles
    "page-title": "Madiyev Salon - Профессиональные услуги депиляции и маникюра",
    "services-title-page": "Услуги - Madiyev Salon",
    "masters-title-page": "Специалисты - Madiyev Salon",
    "booking-title-page": "Запись - Madiyev Salon",
    "contact-title-page": "Контакты - Madiyev Salon",
    "gallery-title-page": "Галерея - Madiyev Salon",

    // Navigation
    "nav-home": "Главная",
    "nav-services": "Услуги",
    "nav-masters": "Специалисты",
    "nav-gallery": "Галерея",
    "nav-booking": "Запись",
    "nav-contact": "Контакты",

    // Hero section
    "hero-title": "Профессиональные услуги депиляции и маникюра",
    "hero-subtitle": "Современные технологии, профессиональные специалисты и максимальный комфорт",
    "hero-book": "Записаться",
    "hero-services": "Услуги",

    // Stats
    "stat-clients": "Довольных клиентов",
    "stat-experience": "Лет опыта",
    "stat-services": "Видов услуг",

    // Page headers
    "services-page-title": "Наши услуги",
    "services-page-subtitle": "Профессиональные услуги депиляции, маникюра и педикюра",
    "masters-page-title": "Наши специалисты",
    "masters-page-subtitle": "Познакомьтесь с профессиональными и опытными специалистами",
    "booking-page-title": "Запись на прием",
    "booking-page-subtitle": "Запишитесь на профессиональное обслуживание в удобное время",
    "contact-page-title": "Контакты",
    "contact-page-subtitle": "Свяжитесь с нами и задайте свои вопросы",
    "gallery-page-title": "Наши работы",
    "gallery-page-subtitle": "Посмотрите результаты наших профессиональных услуг",

    // Services
    "category-all": "Все",
    "category-depilation": "Депиляция",
    "category-manicure": "Маникюр",
    "category-pedicure": "Педикюр",

    // Service names
    "service-legs": "Депиляция ног",
    "service-arms": "Депиляция рук",
    "service-face": "Депиляция лица",
    "service-bikini": "Депиляция бикини",
    "service-manicure": "Маникюр",
    "service-pedicure": "Педикюр",

    // Service details
    "legs-full": "Полная депиляция ног",
    "legs-half": "Депиляция голени",
    "arms-full": "Полная депиляция рук",
    "face-eyebrows": "Коррекция бровей",
    "bikini-classic": "Классическое бикини",
    "manicure-classic": "Классический маникюр",
    "manicure-gel": "Гель-лак маникюр",
    "pedicure-classic": "Классический педикюр",
    "pedicure-spa": "СПА педикюр",

    // Badges
    "badge-popular": "Популярно",
    "badge-new": "Новинка",
    "badge-premium": "Премиум",

    // Masters
    "master-dilbar": "Дильбар Мадиева",
    "master-madina": "Мадина Мавлянова",
    "master-depilation": "Специалист по депиляции",
    "master-nails": "Специалист по маникюру и педикюру",
    "experience-3": "3 года опыта",
    "experience-4": "4 года опыта",

    // Booking
    "booking-why-title": "Почему стоит выбрать нас?",
    "booking-feature-1": "Профессиональные специалисты",
    "booking-feature-2": "Современные технологии",
    "booking-feature-3": "Стерильная и безопасная среда",

    // Form
    "form-title": "Запись на прием",
    "form-subtitle": "Заполните ваши данные",
    "form-name": "Ваше имя *",
    "form-phone": "Номер телефона *",
    "form-service": "Тип услуги *",
    "form-submit": "Записаться",

    // Contact
    "contact-address-title": "Адрес",
    "contact-address": "г. Ташкент, Мирзо-Улугбекский район, ул. Великий Шелковый путь 103",
    "contact-phone-title": "Телефон",
    "contact-hours-title": "Время работы",
    "contact-hours": "Понедельник - Воскресенье: 09:00 - 19:00",

    // Footer
    "footer-description":
      "Профессиональные услуги депиляции, маникюра и педикюра. Гарантия качества и конфиденциальности.",
    "footer-links": "Быстрые ссылки",
    "footer-services": "Услуги",
    "footer-copyright": "© 2024 Madiyev Salon. Все права защищены.",

    // About section
    "about-title": "О салоне Madiyev",
    "about-description":
      "Наш салон - это современный центр красоты, предлагающий профессиональные услуги депиляции, маникюра и педикюра. Мы уделяем внимание индивидуальному подходу к каждому клиенту и высококачественному обслуживанию.",
    "about-btn": "Познакомьтесь со специалистами",

    // Quick services
    "quick-depilation-title": "Депиляция",
    "quick-depilation-desc": "Дильбар Мадиева - Профессиональный специалист по депиляции",
    "quick-manicure-title": "Маникюр",
    "quick-manicure-desc": "Мадина Мавлянова - Специалист по маникюру и педикюру",
    "btn-details": "Подробнее",

    // FAQ
    "faq-title": "Часто задаваемые вопросы",
    "faq-q1": "Как осуществляется запись?",
    "faq-a1":
      'Для записи перейдите в раздел "Запись" на сайте или напишите напрямую в Telegram канал @MaDiNa273. Также можете связаться по телефону.',
    "faq-q2": "Какие цены?",
    "faq-a2":
      'Цены различаются в зависимости от типа услуги. Депиляция от 15,000 до 120,000 сум, маникюр от 50,000 до 90,000 сум. Подробные цены в разделе "Услуги".',

    // Gallery
    "filter-all": "Все",
    "filter-depilation": "Депиляция",
    "filter-manicure": "Маникюр",
    "filter-pedicure": "Педикюр",

    // Testimonials
    "testimonials-title": "Отзывы клиентов",
    "testimonial-1": "Дильбар очень профессиональна! Никакой боли не почувствовала. Результат потрясающий!",
    "testimonial-2": "У Мадины золотые руки! Мой маникюр всегда получается идеальным. Спасибо!",
    "testimonial-3": "Лучший салон! Оба специалиста очень добрые и профессиональные.",
  },

  en: {
    // Page titles
    "page-title": "Madiyev Salon - Professional Depilation and Manicure Services",
    "services-title-page": "Services - Madiyev Salon",
    "masters-title-page": "Specialists - Madiyev Salon",
    "booking-title-page": "Booking - Madiyev Salon",
    "contact-title-page": "Contact - Madiyev Salon",
    "gallery-title-page": "Gallery - Madiyev Salon",

    // Navigation
    "nav-home": "Home",
    "nav-services": "Services",
    "nav-masters": "Specialists",
    "nav-gallery": "Gallery",
    "nav-booking": "Booking",
    "nav-contact": "Contact",

    // Hero section
    "hero-title": "Professional Depilation and Manicure Services",
    "hero-subtitle": "Modern technologies, professional specialists and maximum comfort",
    "hero-book": "Book Now",
    "hero-services": "Services",

    // Stats
    "stat-clients": "Happy clients",
    "stat-experience": "Years of experience",
    "stat-services": "Service types",

    // Page headers
    "services-page-title": "Our Services",
    "services-page-subtitle": "Professional depilation, manicure and pedicure services",
    "masters-page-title": "Our Specialists",
    "masters-page-subtitle": "Meet our professional and experienced specialists",
    "booking-page-title": "Book Appointment",
    "booking-page-subtitle": "Book professional service at your convenient time",
    "contact-page-title": "Contact",
    "contact-page-subtitle": "Contact us and ask your questions",
    "gallery-page-title": "Our Work",
    "gallery-page-subtitle": "See the results of our professional services",

    // Services
    "category-all": "All",
    "category-depilation": "Depilation",
    "category-manicure": "Manicure",
    "category-pedicure": "Pedicure",

    // Service names
    "service-legs": "Leg Depilation",
    "service-arms": "Arm Depilation",
    "service-face": "Face Depilation",
    "service-bikini": "Bikini Depilation",
    "service-manicure": "Manicure",
    "service-pedicure": "Pedicure",

    // Service details
    "legs-full": "Full leg depilation",
    "legs-half": "Half leg depilation",
    "arms-full": "Full arm depilation",
    "face-eyebrows": "Eyebrow shaping",
    "bikini-classic": "Classic bikini",
    "manicure-classic": "Classic manicure",
    "manicure-gel": "Gel polish manicure",
    "pedicure-classic": "Classic pedicure",
    "pedicure-spa": "SPA pedicure",

    // Badges
    "badge-popular": "Popular",
    "badge-new": "New",
    "badge-premium": "Premium",

    // Masters
    "master-dilbar": "Dilbar Madiyeva",
    "master-madina": "Madina Mavlyanova",
    "master-depilation": "Depilation Specialist",
    "master-nails": "Manicure & Pedicure Specialist",
    "experience-3": "3 years of experience",
    "experience-4": "4 years of experience",

    // Booking
    "booking-why-title": "Why choose us?",
    "booking-feature-1": "Professional specialists",
    "booking-feature-2": "Modern technologies",
    "booking-feature-3": "Sterile and safe environment",

    // Form
    "form-title": "Book Appointment",
    "form-subtitle": "Fill in your details",
    "form-name": "Your Name *",
    "form-phone": "Phone Number *",
    "form-service": "Service Type *",
    "form-submit": "Book Now",

    // Contact
    "contact-address-title": "Address",
    "contact-address": "Tashkent City, Mirzo Ulugbek District, Buyuk Ipak Yoli Street 103",
    "contact-phone-title": "Phone",
    "contact-hours-title": "Working Hours",
    "contact-hours": "Monday - Sunday: 09:00 - 19:00",

    // Footer
    "footer-description": "Professional depilation, manicure and pedicure services. Quality and privacy guarantee.",
    "footer-links": "Quick Links",
    "footer-services": "Services",
    "footer-copyright": "© 2024 Madiyev Salon. All rights reserved.",

    // About section
    "about-title": "About Madiyev Salon",
    "about-description":
      "Our salon is a modern beauty center offering professional depilation, manicure and pedicure services. We focus on individual approach to each client and high-quality service.",
    "about-btn": "Meet the specialists",

    // Quick services
    "quick-depilation-title": "Depilation",
    "quick-manicure-title": "Manicure",
    "quick-manicure-desc": "Madina Mavlyanova - Manicure and pedicure specialist",
    "btn-details": "Details",

    // FAQ
    "faq-title": "Frequently Asked Questions",
    "faq-q1": "How to make an appointment?",
    "faq-a1":
      'To book, go to the "Booking" section on the website or write directly to the @MaDiNa273 Telegram channel. You can also contact by phone.',
    "faq-q2": "What are the prices?",
    "faq-a2":
      'Prices vary depending on the type of service. Depilation from 15,000 to 120,000 sum, manicure from 50,000 to 90,000 sum. Detailed prices in the "Services" section.',

    // Gallery
    "filter-all": "All",
    "filter-depilation": "Depilation",
    "filter-manicure": "Manicure",
    "filter-pedicure": "Pedicure",

    // Testimonials
    "testimonials-title": "Client Reviews",
    "testimonial-1": "Dilbar is very professional! I didn't feel any pain. The result is amazing!",
    "testimonial-2": "Madina has golden hands! My manicure always turns out perfect. Thank you!",
    "testimonial-3": "The best salon! Both specialists are very kind and professional.",
  },
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  // Load saved preferences
  currentLanguage = localStorage.getItem("language") || "uz"
  currentTheme = localStorage.getItem("theme") || "light"

  // Apply theme
  document.body.setAttribute("data-theme", currentTheme)
  updateThemeIcon()

  // Apply language
  updateLanguage()

  // Set minimum date for booking
  const dateInput = document.getElementById("date")
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0]
    dateInput.min = today
  }

  // Initialize phone formatting
  initPhoneFormatting()

  // Initialize animations
  initAnimations()

  // Initialize scroll effects
  initScrollEffects()

  console.log("Madiyev Salon website initialized! 🌟")
})

// Theme Management
function toggleTheme() {
  currentTheme = currentTheme === "light" ? "dark" : "light"
  document.body.setAttribute("data-theme", currentTheme)
  localStorage.setItem("theme", currentTheme)
  updateThemeIcon()
}

function updateThemeIcon() {
  const themeToggle = document.querySelector(".theme-toggle i")
  if (themeToggle) {
    themeToggle.className = currentTheme === "dark" ? "fas fa-sun" : "fas fa-moon"
  }
}

// Language Management - FIXED VERSION
function toggleLanguage() {
  const languages = ["uz", "ru", "en"]
  const currentIndex = languages.indexOf(currentLanguage)
  const nextIndex = (currentIndex + 1) % languages.length
  currentLanguage = languages[nextIndex]

  localStorage.setItem("language", currentLanguage)
  updateLanguage()
}

function updateLanguage() {
  // Update current language display
  const currentLangElement = document.getElementById("currentLang")
  if (currentLangElement) {
    currentLangElement.textContent = currentLanguage.toUpperCase()
  }

  // Update ALL elements with data-translate attribute
  const elements = document.querySelectorAll("[data-translate]")
  elements.forEach((element) => {
    const key = element.getAttribute("data-translate")
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      // Handle different element types
      if (element.tagName === "INPUT") {
        if (element.type === "text" || element.type === "tel") {
          element.placeholder = translations[currentLanguage][key]
        } else {
          element.value = translations[currentLanguage][key]
        }
      } else if (element.tagName === "TEXTAREA") {
        element.placeholder = translations[currentLanguage][key]
      } else if (element.tagName === "OPTION") {
        element.textContent = translations[currentLanguage][key]
      } else {
        element.textContent = translations[currentLanguage][key]
      }
    }
  })

  // Update page title
  const titleKey = getCurrentPageTitleKey()
  if (translations[currentLanguage][titleKey]) {
    document.title = translations[currentLanguage][titleKey]
  }

  // Update HTML lang attribute
  document.documentElement.lang = currentLanguage
}

// Get current page title key based on URL
function getCurrentPageTitleKey() {
  const path = window.location.pathname
  if (path.includes("services")) return "services-title-page"
  if (path.includes("masters")) return "masters-title-page"
  if (path.includes("booking")) return "booking-title-page"
  if (path.includes("contact")) return "contact-title-page"
  if (path.includes("gallery")) return "gallery-title-page"
  return "page-title"
}

// Rest of the functions remain the same...
// Mobile Navigation
function toggleMenu() {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
}

// Close mobile menu when clicking on links
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("nav-link")) {
    const hamburger = document.querySelector(".hamburger")
    const navMenu = document.querySelector(".nav-menu")

    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  }
})

// Services Filter
function filterServices(category) {
  const buttons = document.querySelectorAll(".category-btn")
  const cards = document.querySelectorAll(".service-card")

  // Update active button
  buttons.forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")

  // Filter cards
  cards.forEach((card) => {
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "block"
      setTimeout(() => {
        card.style.opacity = "1"
        card.style.transform = "translateY(0)"
      }, 10)
    } else {
      card.style.opacity = "0"
      card.style.transform = "translateY(20px)"
      setTimeout(() => {
        card.style.display = "none"
      }, 300)
    }
  })
}

// Gallery Filter
function filterGallery(category) {
  const buttons = document.querySelectorAll(".filter-btn")
  const items = document.querySelectorAll(".gallery-item")

  // Update active button
  buttons.forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")

  // Filter items
  items.forEach((item) => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block"
      setTimeout(() => {
        item.style.opacity = "1"
        item.style.transform = "scale(1)"
      }, 10)
    } else {
      item.style.opacity = "0"
      item.style.transform = "scale(0.8)"
      setTimeout(() => {
        item.style.display = "none"
      }, 300)
    }
  })
}

// Gallery Modal
function openModal(element) {
  const modal = document.getElementById("galleryModal")
  const modalImg = document.getElementById("modalImage")
  const modalCaption = document.getElementById("modalCaption")

  const img = element.querySelector("img")
  const caption = element.querySelector(".gallery-overlay span")

  modal.style.display = "block"
  modalImg.src = img.src
  modalCaption.textContent = caption.textContent
}

function closeModal() {
  const modal = document.getElementById("galleryModal")
  modal.style.display = "none"
}

// FAQ Toggle
function toggleFAQ(element) {
  const faqItem = element.parentElement
  const answer = faqItem.querySelector(".faq-answer")
  const icon = element.querySelector("i")

  faqItem.classList.toggle("active")

  if (faqItem.classList.contains("active")) {
    answer.style.maxHeight = answer.scrollHeight + "px"
    icon.style.transform = "rotate(180deg)"
  } else {
    answer.style.maxHeight = "0"
    icon.style.transform = "rotate(0deg)"
  }
}

// Phone Formatting
function initPhoneFormatting() {
  const phoneInput = document.getElementById("phone")
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "")

      if (value.startsWith("998")) {
        value = "+" + value
      } else if (value.length > 0 && !value.startsWith("998")) {
        value = "+998" + value
      }

      // Format: +998 XX XXX XX XX
      if (value.length > 4) {
        value = value.slice(0, 4) + " " + value.slice(4)
      }
      if (value.length > 7) {
        value = value.slice(0, 7) + " " + value.slice(7)
      }
      if (value.length > 11) {
        value = value.slice(0, 11) + " " + value.slice(11)
      }
      if (value.length > 14) {
        value = value.slice(0, 14) + " " + value.slice(14, 16)
      }

      e.target.value = value
    })
  }
}

// Service and Master dependency
function updateMaster() {
  const serviceSelect = document.getElementById("service")
  const masterSelect = document.getElementById("master")

  if (!serviceSelect || !masterSelect) return

  const selectedOption = serviceSelect.options[serviceSelect.selectedIndex]
  const masterType = selectedOption.getAttribute("data-master")

  // Reset master selection
  masterSelect.value = ""

  // Enable/disable master options
  const masterOptions = masterSelect.querySelectorAll("option")
  masterOptions.forEach((option) => {
    if (option.value === "") return // Skip default option

    if (masterType) {
      option.disabled = option.value !== masterType
      if (option.value === masterType) {
        option.selected = true
      }
    } else {
      option.disabled = false
    }
  })
}

// Form Submission
document.addEventListener("submit", (e) => {
  if (e.target.id === "bookingForm") {
    e.preventDefault()
    handleBookingSubmission(e.target)
  }
})

async function handleBookingSubmission(form) {
  // Validate form
  if (!validateForm(form)) {
    const errorMsg =
      currentLanguage === "ru"
        ? "Пожалуйста, заполните все обязательные поля!"
        : currentLanguage === "en"
          ? "Please fill in all required fields!"
          : "Iltimos, barcha majburiy maydonlarni to'ldiring!"
    showMessage(errorMsg, "error")
    return
  }

  const formData = new FormData(form)
  const data = Object.fromEntries(formData)

  // Show loading state
  const submitBtn = form.querySelector(".btn-submit")
  const btnText = submitBtn.querySelector(".btn-text")
  const btnLoading = submitBtn.querySelector(".btn-loading")

  btnText.style.display = "none"
  btnLoading.style.display = "flex"
  submitBtn.disabled = true

  try {
    // Send to Telegram (without actual API call for demo)
    await simulateTelegramSend(data)

    // Show success message
    const successMsg =
      currentLanguage === "ru"
        ? "Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время."
        : currentLanguage === "en"
          ? "Your booking has been successfully sent! We will contact you soon."
          : "Buyurtmangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz."
    showMessage(successMsg, "success")

    // Reset form
    form.reset()
  } catch (error) {
    console.error("Error:", error)
    const errorMsg =
      currentLanguage === "ru"
        ? "Произошла ошибка. Пожалуйста, попробуйте еще раз или свяжитесь по телефону."
        : currentLanguage === "en"
          ? "An error occurred. Please try again or contact us by phone."
          : "Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring yoki telefon orqali bog'laning."
    showMessage(errorMsg, "error")
  } finally {
    // Reset button
    btnText.style.display = "inline"
    btnLoading.style.display = "none"
    submitBtn.disabled = false
  }
}

// Simulate Telegram send (replace with actual implementation)
async function simulateTelegramSend(data) {
  // This is where you would implement actual Telegram bot integration
  // For now, we'll just simulate a delay
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Booking data:", data)
      console.log("Would send to @MaDiNa273 Telegram channel")
      resolve()
    }, 2000)
  })
}

// Form Validation
function validateForm(form) {
  const requiredFields = form.querySelectorAll("[required]")
  let isValid = true

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      field.style.borderColor = "#f44336"
      isValid = false
    } else {
      field.style.borderColor = "#eee"
    }
  })

  // Validate phone number
  const phone = form.querySelector("#phone")
  if (phone && phone.value) {
    const phoneRegex = /^\+998\s\d{2}\s\d{3}\s\d{2}\s\d{2}$/
    if (!phoneRegex.test(phone.value)) {
      phone.style.borderColor = "#f44336"
      isValid = false
    }
  }

  return isValid
}

// Show Messages
function showMessage(text, type) {
  const messageContainer = document.getElementById("messageContainer") || createMessageContainer()

  const messageDiv = document.createElement("div")
  messageDiv.className = `${type}-message`
  messageDiv.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between;">
            <span>${text}</span>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: none; border: none; color: inherit; font-size: 1.2rem; cursor: pointer; margin-left: 1rem;">
                &times;
            </button>
        </div>
    `

  messageContainer.appendChild(messageDiv)

  // Auto hide after 5 seconds
  setTimeout(() => {
    if (messageDiv.parentElement) {
      messageDiv.remove()
    }
  }, 5000)
}

function createMessageContainer() {
  const container = document.createElement("div")
  container.id = "messageContainer"
  container.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 3000;
    `
  document.body.appendChild(container)
  return container
}

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number")

  counters.forEach((counter) => {
    const target = Number.parseInt(counter.getAttribute("data-count"))
    const increment = target / 100
    let current = 0

    const updateCounter = () => {
      if (current < target) {
        current += increment
        counter.textContent = Math.ceil(current)
        setTimeout(updateCounter, 20)
      } else {
        counter.textContent = target
      }
    }

    updateCounter()
  })
}

// Scroll Effects
function initScrollEffects() {
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    // Navbar effect
    const navbar = document.querySelector(".navbar")
    if (navbar) {
      if (scrollTop > 100) {
        navbar.style.background = currentTheme === "dark" ? "rgba(26, 26, 26, 0.98)" : "rgba(255, 255, 255, 0.98)"
        navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
      } else {
        navbar.style.background = currentTheme === "dark" ? "rgba(26, 26, 26, 0.95)" : "rgba(255, 255, 255, 0.95)"
        navbar.style.boxShadow = "none"
      }
    }

    // Scroll to top button
    const scrollToTopBtn = document.getElementById("scrollToTop")
    if (scrollToTopBtn) {
      if (scrollTop > 300) {
        scrollToTopBtn.classList.add("visible")
      } else {
        scrollToTopBtn.classList.remove("visible")
      }
    }
  })
}

// Scroll to Top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

// Animations
function initAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"

        // Trigger counter animation for hero section
        if (entry.target.classList.contains("hero")) {
          animateCounters()
        }
      }
    })
  }, observerOptions)

  // Observe animated elements
  const animateElements = document.querySelectorAll(".animate-fade-up, .animate-slide-left, .animate-slide-right")
  animateElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease"
    observer.observe(el)
  })

  // Observe hero section
  const heroSection = document.querySelector(".hero")
  if (heroSection) {
    observer.observe(heroSection)
  }
}

// Keyboard Navigation
document.addEventListener("keydown", (e) => {
  // Close modal with Escape key
  if (e.key === "Escape") {
    const modal = document.getElementById("galleryModal")
    if (modal && modal.style.display === "block") {
      closeModal()
    }
  }

  // Toggle theme with Ctrl+Shift+T
  if (e.ctrlKey && e.shiftKey && e.key === "T") {
    toggleTheme()
  }

  // Toggle language with Ctrl+Shift+L
  if (e.ctrlKey && e.shiftKey && e.key === "L") {
    toggleLanguage()
  }
})

// Real-time form validation
document.addEventListener(
  "blur",
  (e) => {
    if (e.target.hasAttribute("required")) {
      if (e.target.value.trim()) {
        e.target.style.borderColor = "#4caf50"
      } else {
        e.target.style.borderColor = "#f44336"
      }
    }
  },
  true,
)

document.addEventListener(
  "input",
  (e) => {
    if (e.target.hasAttribute("required") && e.target.style.borderColor === "rgb(244, 67, 54)") {
      e.target.style.borderColor = "#eee"
    }
  },
  true,
)
