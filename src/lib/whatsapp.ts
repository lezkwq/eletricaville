export const WHATSAPP_URL = "https://wa.me/5547999329371";
export const serviceNames = [
  "Instalações elétricas",
  "Manutenção elétrica",
  "Elétrica residencial e comercial",
  "Ar condicionado",
  "Portões eletrônicos",
  "Instalações complementares",
];
export type QuoteRequest = { name: string; phone: string; service: string; message: string };
export function validateQuote(data: QuoteRequest): string | null {
  if (data.name.trim().length < 2) return "Informe seu nome.";
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) return "Informe um WhatsApp válido com DDD.";
  if (!serviceNames.includes(data.service)) return "Selecione o tipo de serviço.";
  if (data.message.trim().length < 5) return "Conte um pouco sobre o serviço que você precisa.";
  return null;
}
export function buildQuoteUrl(data: QuoteRequest) {
  const text = `Olá, Elétrica Ville! Gostaria de solicitar um orçamento.\n\nNome: ${data.name.trim()}\nWhatsApp: ${data.phone.trim()}\nServiço: ${data.service}\nMensagem: ${data.message.trim()}`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
