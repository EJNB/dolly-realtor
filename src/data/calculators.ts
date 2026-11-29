// Mortgage calculators hosted on elitekyhomes.com, one URL per language
// (list from Javier, November 29, 2026).
import type { Lang } from '@/i18n';

export type CalculatorKey =
  | 'mortgage'
  | 'amortization'
  | 'affordability'
  | 'debtToIncome'
  | 'saleProceeds';

export type Calculator = {
  key: CalculatorKey;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  url: Record<Lang, string>;
};

export const calculators: Calculator[] = [
  {
    key: 'mortgage',
    name: { es: 'Calculadora de hipoteca', en: 'Mortgage Calculator' },
    description: {
      es: 'Estima tu pago mensual con capital, intereses, impuestos y seguro.',
      en: 'Estimate your monthly payment with principal, interest, taxes and insurance.',
    },
    url: {
      es: 'https://elitekyhomes.com/calculadora-de-hipoteca/',
      en: 'https://elitekyhomes.com/en/mortgage-calculator/',
    },
  },
  {
    key: 'amortization',
    name: { es: 'Calculadora de amortización', en: 'Amortization Calculator' },
    description: {
      es: 'Mira cómo se reparte cada pago entre capital e intereses durante todo el préstamo.',
      en: 'See how each payment splits between principal and interest over the life of the loan.',
    },
    url: {
      es: 'https://elitekyhomes.com/calculadora-de-amortizacion/',
      en: 'https://elitekyhomes.com/en/amortization-calculator/',
    },
  },
  {
    key: 'affordability',
    name: {
      es: 'Calculadora de asequibilidad',
      en: 'Affordability Calculator',
    },
    description: {
      es: 'Descubre cuánta casa puedes pagar según tus ingresos y tus deudas.',
      en: 'Find out how much home you can afford based on your income and debts.',
    },
    url: {
      es: 'https://elitekyhomes.com/calculadora-de-asequibilidad/',
      en: 'https://elitekyhomes.com/en/affordability-calculator/',
    },
  },
  {
    key: 'debtToIncome',
    name: {
      es: 'Calculadora de relación deuda-ingreso (DTI)',
      en: 'Debt-to-Income (DTI) Calculator',
    },
    description: {
      es: 'Calcula qué parte de tus ingresos se va en deudas, un dato clave para calificar.',
      en: 'Calculate how much of your income goes to debt, a key number for qualifying.',
    },
    url: {
      es: 'https://elitekyhomes.com/calculadora-de-relacion-deuda-ingreso-dti/',
      en: 'https://elitekyhomes.com/en/debt-to-income-calculator/',
    },
  },
  {
    key: 'saleProceeds',
    name: {
      es: 'Calculadora de ganancias en la venta de casas',
      en: 'Home Sale Proceeds Calculator',
    },
    description: {
      es: 'Estima cuánto te queda al vender tu casa, después de los costos y del saldo de tu préstamo.',
      en: 'Estimate what you take home from your sale after costs and your loan payoff.',
    },
    url: {
      es: 'https://elitekyhomes.com/calculadora-de-ganancias-de-la-venta-de-viviendas/',
      en: 'https://elitekyhomes.com/en/home-sale-proceeds-calculator/',
    },
  },
];
