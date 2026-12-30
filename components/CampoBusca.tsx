export default function CampoBusca({
  rotulo,
  valor,
  aoMudar,
}: {
  rotulo: string;
  valor: string;
  aoMudar: (valor: string) => void;
}) {
  return (
    <input
      type="search"
      aria-label={rotulo}
      placeholder={rotulo}
      value={valor}
      onChange={(e) => aoMudar(e.target.value)}
      className="w-full mb-4 px-4 py-2.5 campo text-base sm:text-sm"
    />
  );
}
