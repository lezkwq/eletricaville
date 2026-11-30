import { describe, expect, it } from "vitest";
import { buildQuoteUrl, validateQuote, WHATSAPP_URL } from "@/lib/whatsapp";
const request = {
  name: "Ana Silva",
  phone: "(47) 99932-9371",
  service: "Instalações elétricas",
  message: "Preciso revisar o quadro da minha casa.",
};
describe("Orçamento da Elétrica Ville", () => {
  it("envia todos os dados para o número oficial", () => {
    const url = new URL(buildQuoteUrl(request));
    expect(WHATSAPP_URL).toBe("https://wa.me/5547999329371");
    expect(url.pathname).toBe("/5547999329371");
    const message = url.searchParams.get("text");
    for (const value of Object.values(request)) expect(message).toContain(value);
  });
  it("valida os campos antes de abrir a conversa", () => {
    expect(validateQuote(request)).toBeNull();
    for (const field of ["name", "phone", "service", "message"])
      expect(validateQuote({ ...request, [field]: "" })).not.toBeNull();
    expect(validateQuote({ ...request, phone: "123" })).not.toBeNull();
    expect(validateQuote({ ...request, service: "Serviço inexistente" })).not.toBeNull();
  });
});
