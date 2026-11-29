// Loan programs offered through Torres & Co. Lending, in the order and groups
// of https://torresnc.com/loan-programs/ (read on November 29, 2026).
// Each program links to its detail page on torresnc.com.
import type { Lang } from '@/i18n';

export type LoanProgram = {
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  url: string;
};

export type LoanProgramGroup = {
  // Section anchor, shared by both languages.
  id: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  programs: LoanProgram[];
};

const base = 'https://torresnc.com/service';

export const loanProgramsSource = 'https://torresnc.com/loan-programs/';

export const loanProgramGroups: LoanProgramGroup[] = [
  {
    id: 'first-time-buyers',
    title: {
      es: 'Programas para primera casa',
      en: 'First-Time Homebuyer Programs',
    },
    summary: {
      es: 'Pagos iniciales bajos y requisitos flexibles.',
      en: 'Low down payments and flexible guidelines.',
    },
    programs: [
      {
        name: { es: 'HomePath', en: 'HomePath' },
        description: {
          es: 'Financiamiento especial para casas que son propiedad de Fannie Mae.',
          en: 'Special financing for Fannie Mae-owned homes.',
        },
        url: `${base}/homepath/`,
      },
      {
        name: { es: 'Borrow Smart', en: 'Borrow Smart Program' },
        description: {
          es: 'Créditos para el pago inicial o los gastos de cierre, para compradores que califican.',
          en: 'Closing cost or down payment credits for eligible buyers.',
        },
        url: `${base}/borrow-smart-program/`,
      },
      {
        name: { es: 'Préstamo estándar 97 % LTV', en: 'Standard 97% LTV Loan' },
        description: {
          es: 'Pago inicial mínimo para compradores que califican.',
          en: 'Minimal down payment program for qualified borrowers.',
        },
        url: `${base}/standard-97-ltv-loan/`,
      },
      {
        name: { es: 'HomeOne', en: 'HomeOne' },
        description: {
          es: 'Préstamo para primera casa con solo 3 % de pago inicial.',
          en: 'First-time buyer loan with only 3% down.',
        },
        url: `${base}/homeone/`,
      },
      {
        name: { es: 'Home Possible', en: 'Home Possible' },
        description: {
          es: 'Opción accesible para quien compra por primera vez o ya ha comprado antes.',
          en: 'Affordable option for first-time or repeat buyers.',
        },
        url: `${base}/home-possible/`,
      },
      {
        name: { es: 'HomeReady', en: 'HomeReady' },
        description: {
          es: 'Para compradores de ingresos moderados, con solo 3 % de pago inicial.',
          en: 'Designed for moderate-income buyers with just 3% down.',
        },
        url: `${base}/homeready/`,
      },
    ],
  },
  {
    id: 'conventional',
    title: {
      es: 'Préstamos convencionales',
      en: 'Conventional Loan Solutions',
    },
    summary: {
      es: 'Programas confiables para compradores con buen crédito e ingresos estables.',
      en: 'Trusted programs for buyers with strong credit and stable income.',
    },
    programs: [
      {
        name: {
          es: 'Otros préstamos convencionales de tasa fija y ajustable (ARM)',
          en: 'Other Conventional Fixed and ARM Loan Options',
        },
        description: {
          es: 'Elige entre pagos estables o tasa ajustable, según tu presupuesto.',
          en: 'Choose between stable payments or adjustable rates to fit your budget.',
        },
        url: `${base}/other-conventional-fixed-and-arm-loan-options/`,
      },
      {
        name: { es: 'Préstamo estándar 95 % LTV', en: 'Standard 95% LTV Loan' },
        description: {
          es: 'Opciones de pago inicial bajo para compradores que califican.',
          en: 'Offers low down payment options for eligible homebuyers.',
        },
        url: `${base}/standard-95-ltv-loan/`,
      },
    ],
  },
  {
    id: 'fha',
    title: { es: 'Préstamos FHA', en: 'FHA Loan Solutions' },
    summary: {
      es: 'Programas flexibles respaldados por el gobierno para que más familias tengan casa.',
      en: 'Flexible, government-backed programs designed to expand homeownership.',
    },
    programs: [
      {
        name: {
          es: 'FHA Energy Efficient Mortgage (EEM)',
          en: 'FHA Energy Efficient Mortgage (EEM)',
        },
        description: {
          es: 'Suma a tu préstamo FHA fondos para mejoras que ahorran energía.',
          en: 'Adds funds for energy-saving home improvements to your FHA loan.',
        },
        url: `${base}/fha-energy-efficient-mortgage-eem/`,
      },
      {
        name: {
          es: 'FHA Graduated Payment Mortgage (GPM)',
          en: 'FHA Graduated Payment Mortgage (GPM)',
        },
        description: {
          es: 'Pagos iniciales más bajos que suben poco a poco con el tiempo.',
          en: 'Offers lower initial payments that gradually increase over time.',
        },
        url: `${base}/fha-graduated-payment-mortgage-gpm/`,
      },
      {
        name: {
          es: 'FHA para casas prefabricadas y móviles',
          en: 'FHA Manufactured & Mobile Home Loan',
        },
        description: {
          es: 'Financiamiento para casas prefabricadas o móviles que califican.',
          en: 'Financing designed for qualified manufactured or mobile homes.',
        },
        url: `${base}/fha-manufactured-mobile-home-loan/`,
      },
      {
        name: {
          es: 'FHA Cash-Out Refinance',
          en: 'FHA Cash-Out Refinance',
        },
        description: {
          es: 'Usa el valor acumulado de tu casa: refinancias y recibes efectivo.',
          en: 'Access your home equity by refinancing and receiving cash back.',
        },
        url: `${base}/fha-cash-out-refinance/`,
      },
      {
        name: {
          es: 'Casas de HUD (203(b) o 203(k) con fondo para reparaciones)',
          en: 'HUD-Owned Homes (203(b) or 203(k) with Repair Escrow)',
        },
        description: {
          es: 'Financiamiento para comprar casas de HUD, incluido un fondo para reparaciones.',
          en: 'Financing options for purchasing HUD-owned properties, including repair escrows.',
        },
        url: `${base}/hud-owned-homes-203b-or-203k-with-repair-escrow/`,
      },
      {
        name: {
          es: 'FHA 203(k): préstamo de renovación',
          en: 'FHA 203(k) | Renovation Loan',
        },
        description: {
          es: 'La compra y la renovación en una sola hipoteca.',
          en: 'Combines purchase and renovation costs into a single mortgage.',
        },
        url: `${base}/fha-203k-renovation-loan/`,
      },
      {
        name: {
          es: 'FHA 203(b): préstamo FHA estándar',
          en: 'FHA 203(b) | Standard FHA Loan',
        },
        description: {
          es: 'El préstamo FHA estándar para vivienda principal, con pago inicial bajo.',
          en: 'Standard FHA loan for primary residences with low down payment requirements.',
        },
        url: `${base}/fha-203b-standard-fha-loan/`,
      },
      {
        name: {
          es: 'FHA Streamline Refinance',
          en: 'FHA Streamline Refinance',
        },
        description: {
          es: 'Refinanciamiento rápido para quienes ya tienen un préstamo FHA, con menos documentos y costos.',
          en: 'Fast, hassle-free refinancing for current FHA borrowers with minimal documentation and reduced costs.',
        },
        url: `${base}/fha-streamline-refinance/`,
      },
    ],
  },
  {
    id: 'va',
    title: { es: 'Préstamos VA', en: 'VA Loan Solutions' },
    summary: {
      es: 'Beneficios exclusivos para veteranos, militares en servicio activo y cónyuges que califican.',
      en: 'Exclusive benefits for veterans, active-duty service members, and eligible spouses.',
    },
    programs: [
      {
        name: { es: 'VA Cash-Out Refinance', en: 'VA Cash-Out Refinance' },
        description: {
          es: 'Veteranos pueden usar el valor de su casa para obtener efectivo o consolidar deudas.',
          en: 'Allows veterans to tap into home equity for cash needs or debt consolidation.',
        },
        url: `${base}/va-cash-out-refinance/`,
      },
      {
        name: {
          es: 'VA IRRRL (refinanciamiento para reducir la tasa)',
          en: 'VA IRRRL (Interest Rate Reduction Refinance Loan)',
        },
        description: {
          es: 'Refinanciamiento sencillo para bajar los pagos de un préstamo VA.',
          en: 'Simple refinance option to lower VA loan payments.',
        },
        url: `${base}/va-irrrl-interest-rate-reduction-refinance-loan/`,
      },
      {
        name: { es: 'Préstamo VA para comprar', en: 'VA Purchase Loan' },
        description: {
          es: 'Para veteranos y militares en servicio activo, sin pago inicial.',
          en: 'For veterans and active-duty service members, with zero down payment.',
        },
        url: `${base}/va-loan-department-of-veterans-affairs/`,
      },
    ],
  },
  {
    id: 'usda',
    title: { es: 'Préstamos USDA', en: 'USDA Loan Solutions' },
    summary: {
      es: 'Hipotecas respaldadas por el gobierno para comprar casa en zonas rurales.',
      en: 'Government-backed USDA mortgage options designed to make rural homeownership more accessible.',
    },
    programs: [
      {
        name: {
          es: 'USDA Streamline-Assist Refinance',
          en: 'USDA Streamline-Assist Refinance',
        },
        description: {
          es: 'Refinanciamiento simplificado para quienes ya tienen un préstamo USDA.',
          en: 'Simplified refinance option for current USDA borrowers.',
        },
        url: `${base}/usda-streamline-assist-refinance/`,
      },
      {
        name: { es: 'Préstamo USDA para comprar', en: 'USDA Purchase Loan' },
        description: {
          es: 'Sin pago inicial para compradores que califican en zonas rurales.',
          en: 'No down payment required for qualified rural homebuyers.',
        },
        url: `${base}/usda-purchase-loan/`,
      },
    ],
  },
  {
    id: 'jumbo',
    title: { es: 'Préstamos Jumbo', en: 'Jumbo Loan Solutions' },
    summary: {
      es: 'Financiamiento para propiedades de alto valor, por encima de los límites convencionales.',
      en: 'Financing for high-value properties above conforming loan limits.',
    },
    programs: [
      {
        name: {
          es: 'Jumbo basado en activos',
          en: 'Asset-Based / Asset Depletion Jumbo Loan',
        },
        description: {
          es: 'Califica con tus activos líquidos en lugar de tus ingresos.',
          en: 'Qualify using liquid assets instead of traditional income.',
        },
        url: `${base}/asset-based-asset-depletion-jumbo-loan/`,
      },
      {
        name: { es: 'Super Jumbo', en: 'Super Jumbo Loans' },
        description: {
          es: 'Financiamiento para propiedades de valor excepcional.',
          en: 'Financing for exceptionally high-value real estate.',
        },
        url: `${base}/super-jumbo-loans/`,
      },
      {
        name: {
          es: 'Jumbo para segunda casa e inversión',
          en: 'Jumbo for Second Homes & Investment Properties',
        },
        description: {
          es: 'Para casas de vacaciones o propiedades de inversión.',
          en: 'Designed for secondary residences or investment properties.',
        },
        url: `${base}/jumbo-for-second-homes-investment-properties/`,
      },
      {
        name: {
          es: 'Jumbo de tasa ajustable (ARM)',
          en: 'Adjustable Rate Jumbo (ARM)',
        },
        description: {
          es: 'Tasa flexible, ideal si planeas mudarte o refinanciar en pocos años.',
          en: 'Flexible rates ideal for short-term or strategic buyers.',
        },
        url: `${base}/adjustable-rate-jumbo-arm/`,
      },
      {
        name: { es: 'Jumbo de construcción', en: 'Jumbo Construction Loan' },
        description: {
          es: 'El terreno y la construcción de tu casa en un solo préstamo.',
          en: 'Covers land purchase and new home construction in one loan.',
        },
        url: `${base}/construction-to-perm-loans/`,
      },
      {
        name: { es: 'Jumbo de tasa fija', en: 'Fixed Rate Jumbo' },
        description: {
          es: 'Pagos estables a largo plazo para propiedades de alto valor.',
          en: 'Stable long-term payments for high-value properties.',
        },
        url: `${base}/fixed-rate-jumbo/`,
      },
    ],
  },
  {
    id: 'non-qm',
    title: { es: 'Préstamos Non-QM', en: 'Non-QM Loan Solutions' },
    summary: {
      es: 'Para trabajadores independientes, inversionistas y quienes no encajan en las guías tradicionales.',
      en: 'Designed for self-employed, investors, and borrowers outside traditional guidelines.',
    },
    programs: [
      {
        name: {
          es: 'Préstamos basados en activos',
          en: 'Asset Depletion / Asset-Based Loans',
        },
        description: {
          es: 'Usa tus activos personales o de negocio para demostrar que puedes pagar.',
          en: 'Uses personal or business assets to demonstrate repayment ability.',
        },
        url: `${base}/asset-depletion-asset-based-loans/`,
      },
      {
        name: {
          es: 'No-Ratio / Stated Income',
          en: 'No-Ratio / Stated Income Loans',
        },
        description: {
          es: 'Verificación de ingresos simplificada para compradores con experiencia.',
          en: 'Simplified income verification for experienced borrowers.',
        },
        url: `${base}/no-ratio-stated-income-loans/`,
      },
      {
        name: {
          es: 'Préstamos con estado de pérdidas y ganancias (P&L)',
          en: 'P&L (Profit & Loss Statement) Loans',
        },
        description: {
          es: 'Califica con el estado de pérdidas y ganancias de tu negocio.',
          en: 'Qualify based on your business profit and loss statement.',
        },
        url: `${base}/pl-profit-loss-statement-loans/`,
      },
      {
        name: { es: 'Asset Depletion', en: 'Asset Depletion Loans' },
        description: {
          es: 'Usa tus activos personales o de negocio para demostrar que puedes pagar.',
          en: 'Uses personal or business assets to demonstrate repayment ability.',
        },
        url: `${base}/asset-depletion-loans/`,
      },
      {
        name: { es: 'Préstamos con ingresos 1099', en: '1099 Income Loans' },
        description: {
          es: 'Para contratistas independientes y trabajadores por cuenta propia: tus formularios 1099 verifican tus ingresos.',
          en: 'Tailored for independent contractors and gig workers, using 1099 forms to verify income and secure financing.',
        },
        url: `${base}/1099-income-loans/`,
      },
      {
        name: {
          es: 'Préstamos con estados de cuenta bancarios',
          en: 'Bank Statement Loans',
        },
        description: {
          es: 'Para trabajadores independientes: calificas con estados de cuenta en lugar de declaraciones de impuestos.',
          en: 'Perfect for self-employed borrowers, using personal or business bank statements instead of tax returns to qualify.',
        },
        url: `${base}/bank-statement-loans/`,
      },
      {
        name: {
          es: 'DSCR (cobertura del servicio de deuda)',
          en: 'DSCR (Debt Service Coverage Ratio) Loans',
        },
        description: {
          es: 'Para inversionistas: calificas con la renta de la propiedad, no con tus ingresos.',
          en: 'Investor loans based on property income, not personal income.',
        },
        url: `${base}/dscr-debt-service-coverage-ratio-loans/`,
      },
      {
        name: {
          es: 'Préstamos para extranjeros (Foreign National)',
          en: 'Foreign National Loans',
        },
        description: {
          es: 'Para compradores internacionales que invierten en Estados Unidos sin ser residentes.',
          en: 'Designed for international buyers investing in U.S. real estate, with options tailored to non-resident borrowers.',
        },
        url: `${base}/foreign-national-loans/`,
      },
      {
        name: { es: 'Préstamos ITIN', en: 'ITIN Loans' },
        description: {
          es: 'Financiamiento para quienes no tienen número de Seguro Social.',
          en: 'Home financing available for borrowers without a Social Security Number.',
        },
        url: `${base}/itin-loan/`,
      },
    ],
  },
  {
    id: 'refinance',
    title: { es: 'Refinanciamiento', en: 'Refinance Programs' },
    summary: {
      es: 'Opciones para bajar tu pago, usar el valor de tu casa o reestructurar tu préstamo.',
      en: 'Smart options to lower payments, access equity, or restructure your loan.',
    },
    programs: [
      {
        name: {
          es: 'De convencional a convencional',
          en: 'Conventional-to-Conventional Refinance',
        },
        description: {
          es: 'Refinancia un préstamo convencional para conseguir mejores condiciones.',
          en: 'Refinance an existing conventional loan for better terms.',
        },
        url: `${base}/conventional-to-conventional-refinance/`,
      },
      {
        name: {
          es: 'Streamline Refinance (FHA y VA)',
          en: 'Streamline Refinance (FHA & VA)',
        },
        description: {
          es: 'Proceso simplificado para préstamos respaldados por el gobierno.',
          en: 'Simplified process for eligible government-backed loans.',
        },
        url: `${base}/streamline-refinance-fha-va/`,
      },
      {
        name: {
          es: 'USDA Streamline-Assist Refinance',
          en: 'USDA Streamline-Assist Refinance',
        },
        description: {
          es: 'Refinanciamiento simplificado para quienes ya tienen un préstamo USDA.',
          en: 'Simplified refinance option for current USDA borrowers.',
        },
        url: `${base}/usda-streamline-assist-refinance/`,
      },
      {
        name: { es: 'Cash-Out Refinance', en: 'Cash-Out Refinance' },
        description: {
          es: 'Usa el valor de tu casa para renovaciones u otros gastos.',
          en: 'Use your home equity to access funds for renovations or expenses.',
        },
        url: `${base}/cash-out-refinance/`,
      },
      {
        name: { es: 'Rate-and-Term Refinance', en: 'Rate-and-Term Refinance' },
        description: {
          es: 'Baja tu tasa o cambia el plazo sin sacar efectivo.',
          en: 'Lower your rate or change your loan term without taking cash out.',
        },
        url: `${base}/rate-and-term-refinance/`,
      },
    ],
  },
  {
    id: 'reverse',
    title: { es: 'Hipotecas inversas', en: 'Reverse Mortgages' },
    summary: {
      es: 'Para propietarios de 62 años o más: el valor de tu casa se convierte en ingreso sin dejar tu hogar.',
      en: 'Tailored for homeowners 62+, turning equity into income while staying in your home.',
    },
    programs: [
      {
        name: { es: 'HECM para comprar', en: 'HECM for Purchase' },
        description: {
          es: 'Usa una hipoteca inversa para comprar una casa nueva.',
          en: 'Use reverse mortgage funds to buy a new home.',
        },
        url: `${base}/hecm-for-purchase/`,
      },
      {
        name: { es: 'HECM línea de crédito', en: 'HECM Line of Credit' },
        description: {
          es: 'Usa el valor de tu casa cuando lo necesites.',
          en: 'Access funds as needed from your home’s equity.',
        },
        url: `${base}/hecm-for-line-of-credit/`,
      },
      {
        name: {
          es: 'HECM (Home Equity Conversion Mortgage)',
          en: 'HECM (Home Equity Conversion Mortgage)',
        },
        description: {
          es: 'La hipoteca inversa estándar para propietarios de 62 años o más.',
          en: 'Standard reverse mortgage for homeowners 62 and older.',
        },
        url: `${base}/hecm-home-equity-conversion-mortgage/`,
      },
    ],
  },
  {
    id: 'down-payment-assistance',
    title: {
      es: 'Ayuda para el pago inicial',
      en: 'Down Payment Assistance Programs',
    },
    summary: {
      es: 'Subsidios y préstamos perdonables para compradores de primera casa y otros que califican.',
      en: 'Helping first-time and qualifying buyers bridge the gap with grants and forgivable loans.',
    },
    programs: [
      {
        name: {
          es: 'Segundas hipotecas perdonables y subsidios',
          en: 'Forgivable Second Mortgages & Grants',
        },
        description: {
          es: 'Ayuda para el pago inicial que quizás no tengas que devolver.',
          en: 'Down payment help that may not need to be repaid.',
        },
        url: `${base}/forgivable-second-mortgages-grants/`,
      },
      {
        name: {
          es: 'Programas de ayuda del empleador',
          en: 'Employer-Assisted Homeownership Programs',
        },
        description: {
          es: 'Apoyo de tu empleador para comprar casa.',
          en: 'Support from employers to help employees purchase homes.',
        },
        url: `${base}/employer-assisted-homeownership-programs/`,
      },
      {
        name: {
          es: 'Ayuda de tu ciudad o condado',
          en: 'Local Municipality Assistance Programs',
        },
        description: {
          es: 'Fondos o créditos locales para el pago inicial.',
          en: 'Local funds or credits to help with down payments.',
        },
        url: `${base}/local-municipality-assistance-programs/`,
      },
      {
        name: {
          es: 'Programas estatales de vivienda',
          en: 'State Housing Finance Programs',
        },
        description: {
          es: 'Programas de Florida Housing, Kentucky Housing y otros estados: préstamos y ayuda para el pago inicial.',
          en: 'Florida Housing, Kentucky Housing and other state programs with special loans and down payment assistance.',
        },
        url: `${base}/state-housing-finance-programs/`,
      },
    ],
  },
  {
    id: 'specialty',
    title: { es: 'Préstamos especializados', en: 'Specialty Loan Solutions' },
    summary: {
      es: 'Programas para necesidades financieras o de inversión específicas.',
      en: 'Unique programs for specific financial or investment needs.',
    },
    programs: [
      {
        name: {
          es: 'Propiedades en mal estado',
          en: 'Properties in Poor Condition',
        },
        description: {
          es: 'Financiamiento para casas que necesitan reparaciones o renovaciones grandes.',
          en: 'Financing for homes needing major repairs or renovations.',
        },
        url: `${base}/properties-in-poor-condition/`,
      },
      {
        name: { es: 'Hard Money', en: 'Hard Money Loans' },
        description: {
          es: 'Préstamos basados en la propiedad para inversionistas o cierres rápidos.',
          en: 'Asset-based loans for investors or quick-closing opportunities.',
        },
        url: `${base}/hard-money-loans/`,
      },
      {
        name: { es: 'Préstamos comerciales', en: 'Commercial Lending' },
        description: {
          es: 'Financiamiento para propiedades que generan ingresos o para tu negocio.',
          en: 'Financing for income-producing or business-related properties.',
        },
        url: `${base}/commercial-lending/`,
      },
      {
        name: {
          es: 'Préstamo y línea de crédito sobre el valor de tu casa (HELOAN y HELOC)',
          en: 'Home Equity Loan (HELOAN) & Home Equity Line of Credit (HELOC)',
        },
        description: {
          es: 'Pide prestado sobre el valor de tu casa, con tasa fija o como línea de crédito.',
          en: 'Borrow against your home equity with a fixed-rate loan or a line of credit.',
        },
        url: `${base}/heloan/`,
      },
      {
        name: {
          es: 'Préstamos a 40 años o híbridos',
          en: '40-Year Fixed or Hybrid Loans',
        },
        description: {
          es: 'Plazos más largos para bajar el pago mensual.',
          en: 'Extended terms to reduce monthly mortgage payments.',
        },
        url: `${base}/40-year-fixed-or-hybrid-loans/`,
      },
      {
        name: { es: 'Préstamos puente', en: 'Bridge Loans' },
        description: {
          es: 'Compra tu nueva casa antes de vender la actual, con un préstamo a corto plazo.',
          en: 'Short-term financing that helps you buy a new home before selling your current property, ensuring a smooth transition.',
        },
        url: `${base}/bridge-loans/`,
      },
    ],
  },
];
