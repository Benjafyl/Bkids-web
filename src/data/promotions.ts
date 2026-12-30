import { contact } from "@/data/site";

export type PromotionBanner = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  expiresAt?: string;
  imageAspect?: "square" | "poster" | "portrait";
  rates?: { label: string; price: string }[];
};

export const homePromotion: PromotionBanner = {
  eyebrow: "Promoci\u00f3n vigente",
  title: "Todos los lunes 2x1 en entradas",
  text: "Una invitaci\u00f3n especial para empezar la semana jugando, explorando y compartiendo en familia.",
  image: "/images/promotions/home-lunes-2x1-vertical-bkids.png",
  alt: "Promoci\u00f3n todos los lunes 2x1 en entradas BKids",
  primaryLabel: "Ver precios de entradas",
  primaryHref: "/precios",
  secondaryLabel: "Consultar por WhatsApp",
  secondaryHref: contact.whatsappUrl,
};

export const summerWorkshopPromotion: PromotionBanner = {
  eyebrow: "Del 4 al 29 de enero de 2027",
  title: "Talleres de verano",
  text: `¡Ven a jugar y crear de 9:00 a 13:00! Incluimos los materiales y la colación. Te esperamos en ${contact.address}.`,
  rates: [
    { label: "Por día", price: "$20.000" },
    { label: "Hermanos", price: "$18.000" },
    { label: "Por semana", price: "$80.000" },
  ],
  image: "/images/promotions/talleres-verano-enero-2027-bkids.jpg",
  alt: "Talleres de verano en BKids del 4 al 29 de enero de 2027, de 9:00 a 13:00",
  imageAspect: "portrait",
  primaryLabel: "Consultar por WhatsApp",
  primaryHref: `${contact.whatsappUrl.split("?")[0]}?text=${encodeURIComponent(
    "Hola BKids, quiero consultar por los cupos de los talleres de verano de enero de 2027.",
  )}`,
  expiresAt: "2027-01-30T00:00:00-03:00",
};

export const homeFeaturedPromotions: PromotionBanner[] = [
  {
    ...summerWorkshopPromotion,
    primaryLabel: "Ver talleres de verano",
    primaryHref: "/talleres#talleres-verano",
  },
];

export const homeActivePromotions = [homePromotion];

export function isPromotionActive(promotion: PromotionBanner, now = new Date()) {
  return !promotion.expiresAt || now.getTime() < new Date(promotion.expiresAt).getTime();
}
