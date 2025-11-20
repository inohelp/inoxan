import { CartItem, Country } from "@/types";

export const generateWhatsAppMessage = (
  items: CartItem[],
  country: Country,
  subtotal: number,
  savings: number
): string => {
  const lines = ["*New Order Request*", ""];

  items.forEach((item, index) => {
    lines.push(`${index + 1}. *${item.product.name}*`);
    lines.push(`   SKU: ${item.product.sku}`);
    lines.push(`   Quantity: ${item.quantity}`);
    lines.push(
      `   Price: ${country.currency} ${(
        item.product.discount_price * item.quantity
      ).toFixed(2)}`
    );
    lines.push("");
  });

  lines.push("---");
  lines.push(`*Subtotal:* ${country.currency} ${subtotal.toFixed(2)}`);
  lines.push(`*Total Savings:* ${country.currency} ${savings.toFixed(2)}`);
  lines.push(`*Final Total:* ${country.currency} ${subtotal.toFixed(2)}`);
  lines.push("");
  lines.push(`Country: ${country.flag} ${country.name}`);

  return lines.join("\n");
};

export const openWhatsApp = (phoneNumber: string, message: string): void => {
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodedMessage}`;
  window.open(url, "_blank");
};
