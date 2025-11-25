// Бургер-меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.classList.contains("nav__link")) {
      nav.classList.remove("nav--open");
    }
  });
}

// Подсветка активного пункта меню при скролле
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

function updateActiveNav() {
  let currentId = "";
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("nav__link--active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("nav__link--active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

// Табы сценариев
const scenarioTabs = document.getElementById("scenario-tabs");
const tabButtons = document.querySelectorAll(".tabs__btn");
const tabPanes = document.querySelectorAll(".tabs__pane");

if (scenarioTabs) {
  scenarioTabs.addEventListener("click", (event) => {
    const btn = event.target.closest(".tabs__btn");
    if (!btn) return;

    const tabName = btn.dataset.tab;

    tabButtons.forEach((b) => b.classList.remove("tabs__btn--active"));
    btn.classList.add("tabs__btn--active");

    tabPanes.forEach((pane) => {
      pane.classList.toggle(
        "tabs__pane--active",
        pane.dataset.tabContent === tabName
      );
    });
  });
}

// Переключение тарифов (месяц/год)
const billingToggle = document.getElementById("billing-toggle");
const priceValues = document.querySelectorAll(".plan__value");

if (billingToggle) {
  billingToggle.addEventListener("click", (event) => {
    const label = event.target.closest(".billing-toggle__label");
    if (!label) return;

    const billing = label.dataset.billing;

    // Переключаем визуально
    billingToggle.classList.toggle("billing-toggle--yearly", billing === "yearly");
    billingToggle
      .querySelectorAll(".billing-toggle__label")
      .forEach((el) => el.classList.remove("billing-toggle__label--active"));
    label.classList.add("billing-toggle__label--active");

    // Обновляем цифры
    priceValues.forEach((el) => {
      const monthly = el.getAttribute("data-monthly");
      const yearly = el.getAttribute("data-yearly");
      if (billing === "yearly" && yearly !== null) {
        el.textContent = yearly;
      } else if (monthly !== null) {
        el.textContent = monthly;
      }
    });
  });
}

// Аккордеон FAQ
const accordion = document.getElementById("faq-accordion");

if (accordion) {
  accordion.addEventListener("click", (event) => {
    const header = event.target.closest(".accordion__header");
    if (!header) return;

    const item = header.parentElement;
    const isOpen = item.classList.contains("accordion__item--open");

    accordion.querySelectorAll(".accordion__item").forEach((el) => {
      el.classList.remove("accordion__item--open");
    });

    if (!isOpen) {
      item.classList.add("accordion__item--open");
    }
  });
}

// Форма контакта (демо)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const usage = formData.get("usage");

    alert(
      `Спасибо, ${name || "пользователь"}!\n` +
      `В демо-версии заявка никуда не отправляется.\n` +
      `В реальном проекте письмо ушло бы на ${email || "support@focusflow.app"}.\n` +
      `Вы выбрали сценарий: ${usage || "не указан"}.`
    );

    contactForm.reset();
  });
}
