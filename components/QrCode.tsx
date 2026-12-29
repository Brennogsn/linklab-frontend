"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import QRCode from "qrcode";
import { urlCurta } from "@/lib/api";

export function QrCodeImagem({ codigo, tamanho }: { codigo: string; tamanho: number }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    let ativo = true;
    QRCode.toDataURL(urlCurta(codigo), { width: tamanho * 2, margin: 1 }).then((dataUrl) => {
      if (ativo) setSrc(dataUrl);
    });
    return () => {
      ativo = false;
    };
  }, [codigo, tamanho]);

  return (
    <div
      className="rounded-lg border border-gray-200 dark:border-white/10 bg-white p-2 box-content"
      style={{ width: tamanho, height: tamanho }}
    >
      {src && (
        // eslint-disable-next-line @next/next/no-img-element -- data URL gerada no navegador
        <img src={src} alt={`QR Code para /${codigo}`} width={tamanho} height={tamanho} />
      )}
    </div>
  );
}

export function BotaoBaixarQrCode({
  codigo,
  className,
  children,
}: {
  codigo: string;
  className: string;
  children: React.ReactNode;
}) {
  async function baixar() {
    const a = document.createElement("a");
    a.href = await QRCode.toDataURL(urlCurta(codigo), { width: 800, margin: 2 });
    a.download = `qrcode-${codigo}.png`;
    a.click();
  }

  return (
    <button type="button" onClick={baixar} className={className}>
      <Download size={12} />
      {children}
    </button>
  );
}
