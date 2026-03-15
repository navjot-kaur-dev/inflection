import { useMemo } from 'react';

export function useInflation(prices) {
  // Group prices by item name to track history
  const history = prices.reduce((acc, curr) => {
    if (!acc[curr.name]) acc[curr.name] = [];
    acc[curr.name].push(curr);
    return acc;
  }, {});

  // Calculate percentage change for each item
  const trends = Object.keys(history).map(name => {
    const sorted = [...history[name]].sort((a, b) => new Date(a.date) - new Date(b.date));
    const first = sorted[0].price;
    const last = sorted[sorted.length - 1].price;
    const change = ((last - first) / first) * 100;

    return { name, change, currentPrice: last, history: sorted };
  });

  // Calculate Personal CPI (average of all changes)
  const avgInflation = trends.length > 0 
    ? trends.reduce((sum, item) => sum + item.change, 0) / trends.length 
    : 0;

  return { trends, avgInflation };
}