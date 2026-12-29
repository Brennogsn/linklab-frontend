import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0a0a12] text-white flex flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-5xl font-bold text-purple-400">404</p>
      <h1 className="text-xl font-semibold">Página não encontrada</h1>
      <p className="text-sm text-gray-400">O endereço pode ter mudado ou nunca ter existido.</p>
      <Link
        href="/"
        className="mt-2 bg-purple-600 hover:bg-purple-700 transition font-medium px-6 py-3 rounded-lg"
      >
        Ir para o LinkLab
      </Link>
    </main>
  );
}
