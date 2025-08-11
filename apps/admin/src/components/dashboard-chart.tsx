'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const data = [
  { month: 'Jan', approved: 120000, pending: 45000 },
  { month: 'Feb', approved: 132000, pending: 48000 },
  { month: 'Mar', approved: 95000, pending: 38000 },
  { month: 'Apr', approved: 178000, pending: 56000 },
  { month: 'May', approved: 156000, pending: 62000 },
  { month: 'Jun', approved: 210000, pending: 78000 },
  { month: 'Jul', approved: 245000, pending: 85000 },
  { month: 'Aug', approved: 189000, pending: 72000 },
  { month: 'Sep', approved: 204000, pending: 68000 },
  { month: 'Oct', approved: 218000, pending: 75000 },
  { month: 'Nov', approved: 245000, pending: 82000 },
  { month: 'Dec', approved: 267000, pending: 90000 },
];

export function DashboardChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          barGap={4}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="hsl(0, 0%, 90%)"
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 }}
            tickMargin={8}
          />
          <YAxis
            tickFormatter={(value) =>
              new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                notation: 'compact',
                maximumFractionDigits: 0,
              }).format(value)
            }
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 }}
            width={60}
          />
          <Tooltip
            formatter={(value) =>
              new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(value as number)
            }
            labelStyle={{ fontWeight: 'bold' }}
            contentStyle={{
              borderRadius: '6px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
              border: '1px solid hsl(0, 0%, 90%)',
            }}
          />
          <Bar
            dataKey="approved"
            fill="hsl(215, 25%, 60%)"
            radius={[4, 4, 0, 0]}
            name="Approved Loans"
          />
          <Bar
            dataKey="pending"
            fill="hsl(30, 20%, 70%)"
            radius={[4, 4, 0, 0]}
            name="Pending Loans"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
