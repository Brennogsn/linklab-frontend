import type { Metadata } from "next";
import EntrarForm from "@/components/EntrarForm";

export const metadata: Metadata = {
  title: "Entrar ou criar conta - LinkLab",
  alternates: { canonical: "/entrar" },
};

export default async function EntrarPage({
  searchParams,
}: {
  searchParams: Promise<{ conta?: string }>;
}) {
  const { conta } = await searchParams;
  return <EntrarForm abaInicial={conta === "nova" ? "criar-conta" : "entrar"} />;
}
