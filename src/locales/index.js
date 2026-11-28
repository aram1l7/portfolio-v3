const linkClass = "text-blue-500 underline hover:text-blue-700";

export const dictionary = {
  en: {
    name: "Aram Martirosyan",
    role: "Full Stack Developer for Fintech & Payments",
    aboutMe: "About me",
    info: "I build payment and checkout experiences for fintech products, from the customer-facing UI to the APIs and SDKs behind them. I have 5+ years of experience with React and Node.js, 2.5+ of them in fintech, across startups and international companies. Open to contract work across frontend, full stack, and backend.",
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
        text: "Designed a B2B payment processor widget in Remix.js that helped US businesses access long-term financing, built the integration SDK, and led end-to-end testing with Jest and Cypress.",
      },
      {
        title: "Rentnbuy: SaaS platform",
        text: "Integrated Stripe billing, built a custom checkout page, and implemented a discount system.",
      },
    ],
    contactMe: "Contact me",
    contactHtml: `To discuss a project, you can drop me an <a class="${linkClass}" href="mailto:aram18m@gmail.com">email</a>, or message me on <a class="${linkClass}" href="https://t.me/arammartirosyaan" target="_blank" rel="noopener noreferrer">Telegram</a> or <a class="${linkClass}" href="https://linkedin.com/in/arammartirosyann" target="_blank" rel="noopener noreferrer">LinkedIn</a>.`,
    footerText: "Aram Martirosyan. All rights reserved.",
  },
  ru: {
    name: "Арам Мартиросян",
    role: "Full Stack разработчик для финтеха и платежей",
    aboutMe: "Обо мне",
    info: "Я создаю платёжные решения и чекауты для финтех-продуктов: от клиентского интерфейса до API и SDK. Более 5 лет опыта с React и Node.js, из них более 2,5 лет в финтехе, в стартапах и международных компаниях. Открыт к контрактной работе: фронтенд, фулстек и бэкенд.",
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
        text: "Разработал B2B-виджет платёжного процессора на Remix.js, помогавший компаниям из США получать долгосрочное финансирование, создал SDK для интеграции и возглавил end-to-end тестирование на Jest и Cypress.",
      },
      {
        title: "Rentnbuy: SaaS-платформа",
        text: "Интегрировал биллинг Stripe, создал кастомную страницу оплаты и реализовал систему скидок.",
      },
    ],
    contactMe: "Связаться со мной",
    contactHtml: `Чтобы обсудить проект, напишите мне на <a class="${linkClass}" href="mailto:aram18m@gmail.com">почту</a>, в <a class="${linkClass}" href="https://t.me/arammartirosyaan" target="_blank" rel="noopener noreferrer">Telegram</a> или <a class="${linkClass}" href="https://linkedin.com/in/arammartirosyann" target="_blank" rel="noopener noreferrer">LinkedIn</a>.`,
    footerText: "Арам Мартиросян. Все права защищены.",
  },
};
