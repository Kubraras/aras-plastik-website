import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({ phone, label }: { phone: string | null; label: string }) {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  const number = digits.startsWith("00")
    ? digits.slice(2)
    : digits.startsWith("90")
      ? digits
      : digits.startsWith("0")
        ? `90${digits.slice(1)}`
        : digits.length === 10
          ? `90${digits}`
          : digits;
  if (!number) return null;
  return <a className="whatsapp-float" href={`https://wa.me/${number}`} target="_blank" rel="noreferrer" aria-label={label}><MessageCircle size={20} /><span>{label}</span></a>;
}
