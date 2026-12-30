"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type Props = {
  pontos: { label: string; cliques: number }[];
  altura: number;
  /** Texto do título do balão que aparece ao passar o mouse. */
  tituloBalao?: (label: React.ReactNode) => string;
};

export default function GraficoCliques({ pontos, altura, tituloBalao }: Props) {
  return (
    <ResponsiveContainer width="100%" height={altura}>
      <LineChart data={pontos}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-white/10" />
        <XAxis dataKey="label" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis width={32} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
        <Tooltip
          contentStyle={{ borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: "#171717" }}
          labelFormatter={tituloBalao}
        />
        <Line type="monotone" dataKey="cliques" stroke="#9333ea" strokeWidth={2} dot={{ r: 3, fill: "#9333ea" }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
