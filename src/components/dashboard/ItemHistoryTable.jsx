import React from 'react';
import { Trash2 } from 'lucide-react';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { initDB } from '../../db/localStore';

export default function ItemHistoryTable({ items, onRefresh }) {
  const deleteEntry = async (id) => {
    const db = await initDB();
    await db.delete('prices', id);
    onRefresh();
  };

  if (items.length === 0) return <div className="py-12 text-center text-text-muted uppercase text-xs font-bold tracking-widest">No Records Found</div>;

  return (
    <div className="w-full overflow-x-auto">
      <div className="inline-block min-w-full align-middle">
        <table className="min-w-full divide-y divide-primary/5">
          <thead>
            <tr className="text-text-muted text-[10px] font-black uppercase tracking-widest text-left">
              <th className="pb-4 pr-4">Date</th>
              <th className="pb-4 pr-4">Description</th>
              <th className="pb-4 pr-4 text-right">Value</th>
              <th className="pb-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/5">
            {[...items].reverse().map((item) => (
              <tr key={item.id} className="group transition-colors hover:bg-primary/[0.02]">
                <td className="py-4 pr-4 text-xs text-text-muted">{formatDate(item.date)}</td>
                <td className="py-4 pr-4 font-bold text-sm tracking-tight">{item.name}</td>
                <td className="py-4 pr-4 text-right font-mono font-bold text-primary">{formatCurrency(item.price)}</td>
                <td className="py-4 text-right">
                  <button onClick={() => deleteEntry(item.id)} className="p-2 text-text-muted hover:text-danger transition-colors">
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}