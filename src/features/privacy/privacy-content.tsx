'use client';

import Link from 'next/link';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { usePreferences } from '@/shared/config/preferences';
import { SITE } from '@/shared/config/site';

export function PrivacyContent() {
  const { lang, toggleLang, theme, toggleTheme } = usePreferences();
  const uk = lang === 'uk';

  const sections = uk
    ? [
        {
          title: '1. Про сервіс',
          paragraphs: [
            'Paymock — це пісочниця (sandbox) для тестування інтеграції еквайрингу. Сервіс імітує роботу платіжного шлюзу: створення інвойсів, демо-сторінку оплати та доставку вебхуків про результат тестового «платежу». Реальні кошти через Paymock не проходять.',
          ],
        },
        {
          title: '2. Які дані ми зберігаємо',
          paragraphs: [
            'Акаунт: через сервіс автентифікації Clerk ми зберігаємо ваш email, ім’я (якщо ви його вказали) та унікальний ідентифікатор користувача. Паролі на стороні Paymock не зберігаються.',
            'Мерчант-проєкти: назва проєкту, ЄДРПОУ, логотип та дата створення. Токен мерчанта (X-Token) і персональні токени (PAT) зберігаються виключно у вигляді криптографічних хешів — початкове значення показується один раз при створенні.',
            'Інвойси та вебхуки: сума, валюта, призначення платежу, статус, налаштування вебхуків/повернення, а також логи тестових запитів і відповідей вебхуків для налагодження інтеграції.',
            'Демо-платежі: синтетичні тестові дані, які вводяться на демо-формі оплати (ім’я, email, коментар). Це дані, потрібні лише щоб імітувати поведінку реального чекауту.',
          ],
        },
        {
          title: '3. Платіжні реквізити',
          paragraphs: [
            'Paymock не приймає, не обробляє і не зберігає справжні номери карток, CVV-коди чи інші платіжні реквізити. Демо-форма оплати не виконує жодних реальних фінансових операцій, тому PCI DSS до сервісу не застосовується.',
          ],
        },
        {
          title: '4. Технічні дані та логи',
          paragraphs: [
            'Сервіс працює на базі Cloudflare Workers та Cloudflare D1. Журнали спостережуваності можуть містити технічні метадані запитів (час, статус відповіді, обробку помилок) і використовуються виключно для діагностики та безпеки.',
          ],
        },
        {
          title: '5. Треті сторони',
          paragraphs: [
            'Ми передаємо мінімум даних двом постачальникам: Clerk (автентифікація та сесії) і Cloudflare (хостинг та база даних). Ми не продаємо і не передаємо дані рекламним мережам, брокерам даних чи аналітичним платформам.',
          ],
        },
        {
          title: '6. Зберігання та видалення даних',
          paragraphs: [
            'Дані зберігаються, поки ваш акаунт активний. Проєкт разом з інвойсами, логами вебхуків і токенами ви можете видалити самостійно з панелі керування. Щоб видалити акаунт та всі пов’язані дані, напишіть нам — ми виконаємо запит протягом 30 днів.',
          ],
        },
        {
          title: '7. Контакти',
          paragraphs: [
            `Питання щодо цієї політики або ваших даних: ${SITE.supportEmail}.`,
            'Дата набуття чинності: 3 грудня 2026 року. Якщо політика зміниться, ми оновимо цю сторінку.',
          ],
        },
      ]
    : [
        {
          title: '1. About the Service',
          paragraphs: [
            'Paymock is an acquiring sandbox for testing payment integrations. It simulates a payment gateway: invoice creation, a demo checkout page, and signed webhook deliveries. No real money is processed through Paymock.',
          ],
        },
        {
          title: '2. Data We Store',
          paragraphs: [
            'Account: via Clerk authentication, we store your email, name (if provided), and unique user ID. Passwords are never stored by Paymock.',
            'Merchant projects: project name, EDRPOU, logo URL, and creation date. Merchant tokens (X-Token) and personal access tokens (PAT) are stored exclusively as cryptographic hashes — raw values are shown once on creation.',
            'Invoices & webhooks: amount, currency, payment purpose, status, webhook/redirect URLs, and webhook delivery logs used for debugging your integration.',
            'Demo payments: synthetic test inputs entered on the demo checkout page (name, email, comment) used solely to simulate a real checkout flow.',
          ],
        },
        {
          title: '3. Payment Details',
          paragraphs: [
            'Paymock does not accept, process, or store real card numbers, CVV codes, or actual payment credentials. Because the demo checkout performs no real financial transactions, PCI DSS does not apply.',
          ],
        },
        {
          title: '4. Technical Data & Logs',
          paragraphs: [
            'The service runs on Cloudflare Workers and Cloudflare D1. Observability logs may contain technical request metadata (timestamps, status codes, error handling) strictly for diagnostics and security.',
          ],
        },
        {
          title: '5. Third Parties',
          paragraphs: [
            'We share minimal data with two infrastructure providers: Clerk (authentication and sessions) and Cloudflare (hosting and database). We never sell or share data with ad networks, data brokers, or analytics platforms.',
          ],
        },
        {
          title: '6. Data Retention & Deletion',
          paragraphs: [
            'Data is retained while your account remains active. You can delete any project along with its invoices, webhook logs, and tokens directly from the dashboard. To delete your account and all associated data, contact us and we will fulfill your request within 30 days.',
          ],
        },
        {
          title: '7. Contact',
          paragraphs: [
            `Questions about this policy or your data: ${SITE.supportEmail}.`,
            'Effective date: December 3, 2026. If this policy changes, we will update this page.',
          ],
        },
      ];

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <header className="sticky top-0 z-20 flex h-12 w-full items-center justify-between border-b border-border/60 bg-background/95 px-6 backdrop-blur sm:px-10 lg:px-16">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild className="-ml-2 gap-1.5 text-xs">
            <Link href="/">
              <ArrowLeft className="size-3.5" />
              {uk ? 'Назад до панелі' : 'Back to dashboard'}
            </Link>
          </Button>
          <span className="hidden h-4 w-px bg-border sm:inline-block" />
          <span className="hidden text-xs font-medium text-muted-foreground sm:inline-block">
            Paymock
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLang}
            className="h-8 px-2.5 text-xs font-medium"
          >
            {uk ? 'UK' : 'EN'}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="size-8"
            aria-label={uk ? 'Змінити тему' : 'Toggle theme'}
          >
            {theme === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </Button>
        </div>
      </header>

      <main className="w-full px-6 py-10 sm:px-10 lg:px-16">
        <div className="border-b border-border/60 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {uk ? 'Політика конфіденційності' : 'Privacy Policy'}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {uk
              ? 'Коротко: Paymock зберігає мінімум даних, потрібних для роботи пісочниці, не торкається справжніх платіжних реквізитів і не передає нічого третім сторонам, крім автентифікації та хостингу.'
              : 'In short: Paymock stores only the minimum data needed to run the sandbox, never touches real payment credentials, and shares nothing with third parties beyond authentication and hosting.'}
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="text-base leading-7 text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
