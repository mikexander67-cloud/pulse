"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { revenueSeries, signupsSeries, channelSplit } from "@/lib/data";

const axis = { stroke: "#8a8fa3", fontSize: 12 };
const grid = "#1e2030";

const tooltipStyle = {
  background: "#11131d",
  border: "1px solid #1e2030",
  borderRadius: 12,
  color: "#e9eaf2",
  fontSize: 12,
};

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={revenueSeries} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="mrr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
        <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} />
        <YAxis tick={axis} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => `$${Number(v).toLocaleString()}`} />
        <Area type="monotone" dataKey="mrr" stroke="#34d399" strokeWidth={2} fill="url(#mrr)" name="MRR" />
        <Area type="monotone" dataKey="expansion" stroke="#38bdf8" strokeWidth={2} fill="url(#exp)" name="Expansion" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SignupsChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={signupsSeries} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
        <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} />
        <YAxis tick={axis} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#16192755" }} />
        <Bar dataKey="signups" fill="#34d399" radius={[4, 4, 0, 0]} name="Signups" />
        <Bar dataKey="activated" fill="#2a3550" radius={[4, 4, 0, 0]} name="Activated" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ChannelDonut() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Number(v)}%`} />
        <Pie data={channelSplit} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3} stroke="none">
          {channelSplit.map((c) => (
            <Cell key={c.name} fill={c.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

export function MiniSpark({ data, color = "#34d399" }: { data: number[]; color?: string }) {
  const series = data.map((v, i) => ({ i, v }));
  return (
    <ResponsiveContainer width="100%" height={36}>
      <LineChart data={series} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
