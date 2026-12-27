// Single source of truth for the sample workshop's facts, so the
// homepage, services, contact page and footer never disagree.
export const SHOP_NAME = "Summit Auto";
export const SHOP_AREA = "Effurun";
export const SHOP_CITY = "Warri";
export const SHOP_PHONE_DISPLAY = "+234 904 035 5802";
export const SHOP_PHONE_TEL = "+2349040355802";
export const SHOP_LOCATION = "Refinery Road, Effurun, Warri, Delta State";
export const SHOP_HOURS = "Monday to Saturday, 8am to 6pm";

const WHATSAPP_NUMBER = "2349040355802";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Every generic WhatsApp button on this sample site carries this
// message, so enquiries about buying a site like this land ready
// to answer.
export const WHATSAPP_URL = whatsappUrl(
  "Hi, I saw the mechanic sample website and I want one for my workshop.",
);

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;
