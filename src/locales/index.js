const linkClass = "text-blue-500 underline hover:text-blue-700";
const WHATSAPP_NUMBER = "37498319009";
const blank = 'target="_blank" rel="noopener noreferrer"';

export const dictionary = {
  en: {
    name: "Aram Martirosyan",
    role: "Senior Full Stack Developer for Fintech & Payments",
    aboutMe: "About me",
    info: "I help fintech and SaaS companies ship payment products: checkout flows, payment widgets, Stripe billing, and the APIs and SDKs behind them. I have 6+ years of experience across the full stack (React, Node.js, NestJS, PostgreSQL), including a B2B payment processor at GrailPay that helped US businesses access long-term financing. I focus on fast checkout, reliable APIs, and well-tested code. Open to contract and full-time roles.",
    helpTitle: "What I can help with",
    helpItems: [
      {
        title: "Payment and checkout flows",
        text: "Embeddable payment widgets and custom checkout pages that are fast and low-friction.",
      },
      {
        title: "Stripe integrations",
        text: "Subscriptions, billing, discounts, and promo logic.",
      },
      {
        title: "SDKs and APIs for developers",
        text: "I built a TypeScript/Express SDK that cut client integration time from hours to minutes.",
      },
      {
        title: "Performance and reliability",
        text: "Redis caching, query optimization, and test coverage. I took a payments product from ~50% to 95%.",
      },
    ],
    workTitle: "Selected work",
    workItems: [
      {
        title: "GrailPay: B2B payments, US",
        text: "Designed a payment processor widget in Remix.js that helped US businesses access long-term financing. Built the integration SDK (setup time from hours to minutes), raised test coverage from ~50% to 95% with Jest and Cypress, and cut API response times from ~1.5s to ~0.8s with Redis caching.",
      },
      {
        title: "Rentnbuy: property-tech SaaS",
        text: "Integrated Stripe billing with Laravel Cashier, built a custom checkout page in React, and implemented a discount system.",
      },
      {
        title: "Zaneffi: AI due diligence platform",
        text: "Built the NestJS backend for AI-powered code analysis and due diligence reports. Cut API response times by 45%, tripled file-processing throughput, and reduced manual report preparation time by 70%.",
      },
    ],
    contactMe: "Contact me",
    bookCall: "Book an intro call",
    contactHtml: `Or reach me directly: <a class="${linkClass}" href="mailto:aram18m@gmail.com">Email</a> · <a class="${linkClass}" href="https://wa.me/${WHATSAPP_NUMBER}" ${blank}>WhatsApp</a> · <a class="${linkClass}" href="https://t.me/arammartirosyaan" ${blank}>Telegram</a> · <a class="${linkClass}" href="https://linkedin.com/in/arammartirosyann" ${blank}>LinkedIn</a>`,
    footerText: "Aram Martirosyan. All rights reserved.",
    resume: "Download Resume",
  },
  ru: {
    name: "Арам Мартиросян",
    role: "Senior Full Stack разработчик для финтеха и платежей",
    aboutMe: "Обо мне",
    info: "Я помогаю финтех и SaaS-компаниям выпускать платёжные продукты: сценарии оплаты, платёжные виджеты, биллинг на Stripe, а также API и SDK, на которых всё это работает. У меня более 6 лет опыта full-stack-разработки (React, Node.js, NestJS, PostgreSQL), в том числе работа над B2B-платёжным процессором в GrailPay, который помогал американским компаниям получать долгосрочное финансирование. Я уделяю особое внимание быстрому оформлению заказа, надёжным API и хорошо протестированному коду. Открыт к контрактной работе и к предложениям о полной занятости.",
    helpTitle: "Чем могу помочь",
    helpItems: [
      {
        title: "Платежи и чекаут",
        text: "Встраиваемые платёжные виджеты и кастомные страницы оплаты: быстрые и без лишних шагов.",
      },
      {
        title: "Интеграции Stripe",
        text: "Подписки, биллинг, скидки и промо-логика.",
      },
      {
        title: "SDK и API для разработчиков",
        text: "Я создал SDK на TypeScript/Express, который сократил время интеграции для клиентов с часов до минут.",
      },
      {
        title: "Производительность и надёжность",
        text: "Кэширование в Redis, оптимизация запросов и тесты. Поднял покрытие платёжного продукта с ~50% до 95%.",
      },
    ],
    workTitle: "Избранные проекты",
    workItems: [
      {
        title: "GrailPay: B2B-платежи, США",
        text: "Разработал виджет платёжного процессора на Remix.js, помогавший компаниям из США получать долгосрочное финансирование. Создал SDK для интеграции (время подключения сократилось с часов до минут), поднял покрытие тестами с ~50% до 95% на Jest и Cypress и сократил время ответа API с ~1,5 с до ~0,8 с с помощью Redis.",
      },
      {
        title: "Rentnbuy: SaaS для proptech",
        text: "Интегрировал биллинг Stripe через Laravel Cashier, создал кастомную страницу оплаты на React и реализовал систему скидок.",
      },
      {
        title: "Zaneffi: AI-платформа для due diligence",
        text: "Создал бэкенд на NestJS для AI-анализа кода и отчётов due diligence. Сократил время ответа API на 45%, утроил пропускную способность обработки файлов и сократил время подготовки отчётов вручную на 70%.",
      },
    ],
    bookCall: "Записаться на ознакомительный звонок",
    contactMe: "Связаться со мной",
    contactHtml: `Или напишите напрямую: <a class="${linkClass}" href="mailto:aram18m@gmail.com">Почта</a> · <a class="${linkClass}" href="https://wa.me/${WHATSAPP_NUMBER}" ${blank}>WhatsApp</a> · <a class="${linkClass}" href="https://t.me/arammartirosyaan" ${blank}>Telegram</a> · <a class="${linkClass}" href="https://linkedin.com/in/arammartirosyann" ${blank}>LinkedIn</a>`,
    footerText: "Арам Мартиросян. Все права защищены.",
    resume: "Скачать резюме"
  },
};
