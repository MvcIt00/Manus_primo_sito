export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "App";

export const APP_LOGO = "/logo.svg";

export const COMPANY_NAME = "Carrelli Elevatori";
export const COMPANY_PHONE = "+39 0586 XXX XXX";
export const COMPANY_EMAIL = "info@carrellelevatori.it";
export const COMPANY_ADDRESS = "Livorno, Toscana";

export const MAIN_BRAND = "CAT";
export const BRANDS = ["CAT", "EP Equipment", "Heli", "Haulotte", "RCM"];

export const MAIN_CITIES = [
  { name: "Livorno", slug: "livorno" },
  { name: "Pisa", slug: "pisa" },
  { name: "Lucca", slug: "lucca" },
  { name: "Grosseto", slug: "grosseto" },
  { name: "Massa-Carrara", slug: "massa-carrara" },
];

export const SERVICES = [
  { name: "Noleggio", slug: "noleggio", icon: "Truck" },
  { name: "Vendita", slug: "vendita", icon: "ShoppingCart" },
  { name: "Assistenza", slug: "assistenza", icon: "Wrench" },
  { name: "Corsi", slug: "corsi", icon: "BookOpen" },
];

export const PRODUCT_TYPES = [
  { name: "Carrelli Elevatori Elettrici", slug: "carrelli-elevatori-elettrici" },
  { name: "Carrelli Elevatori Diesel", slug: "carrelli-elevatori-diesel" },
  { name: "Transpallet Elettrici", slug: "transpallet-elettrici" },
  { name: "Carrelli Retrattili", slug: "carrelli-retrattili" },
  { name: "Carrelli Trilaterali", slug: "carrelli-trilaterali" },
  { name: "Piattaforme Aeree", slug: "piattaforme-aeree" },
  { name: "Gru", slug: "gru" },
  { name: "Macchine Pulizia", slug: "macchine-pulizia" },
];

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
