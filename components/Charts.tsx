"use client";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { STATUS_COLOR } from "@/lib/constants";

const PIE = ["#CE7F20", "#607938", "#533416", "#b96b13", "#8aa35a", "#d9b377", "#30351d"];

export function StatusChart({ rows }: { rows: { status: string; count: number }[] }) {
  if (!rows?.length) return <p className="py-10 text-center text-sm text-[#655c49]">No jobs yet.</p>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={rows}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="status" tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
        <Tooltip />
        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
          {rows.map((r) => (
            <Cell key={r.status} fill={STATUS_COLOR[r.status] || "#607938"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function CategoryChart({ rows }: { rows: { category: string; count: number }[] }) {
  if (!rows?.length) return <p className="py-10 text-center text-sm text-[#655c49]">No services yet.</p>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={rows} dataKey="count" nameKey="category" outerRadius={90} label>
          {rows.map((_, i) => (
            <Cell key={i} fill={PIE[i % PIE.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}
