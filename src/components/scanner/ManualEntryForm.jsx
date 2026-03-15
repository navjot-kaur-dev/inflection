import React, { useActionState } from 'react';
import { savePriceEntry } from '../../db/localStore';

export default function ManualEntryForm({ onAdded }) {
  const [state, submitAction, isPending] = useActionState(async (prev, formData) => {
    const entry = {
      name: formData.get('item'),
      price: parseFloat(formData.get('price')),
    };
    await savePriceEntry(entry);
    onAdded();
    return { success: true };
  }, {});

  return (
    <form action={submitAction} className="grid grid-cols-1 @sm:grid-cols-3 gap-4">
      <input name="item" placeholder="Item name" required className="bg-white/5 border border-white/10 p-2 rounded-lg" />
      <input name="price" type="number" step="0.01" placeholder="Price" required className="bg-white/5 border border-white/10 p-2 rounded-lg" />
      <button disabled={isPending} className="bg-primary text-black font-bold rounded-lg p-2">
        {isPending ? 'Saving...' : 'Add'}
      </button>
    </form>
  );
}