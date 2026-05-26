"use client";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { name: "Lun", users: 30 },
  { name: "Mar", users: 50 },
  { name: "Mie", users: 80 },
  { name: "Jue", users: 60 },
  { name: "Vie", users: 100 },
];

export default function ChartGym() {

  return (

    <LineChart
      width={700}
      height={300}
      data={data}
    >

      <Line
        type="monotone"
        dataKey="users"
      />

      <CartesianGrid stroke="#333" />

      <XAxis dataKey="name" />

      <YAxis />

      <Tooltip />

    </LineChart>

  );

}