import React, { useActionState, useState } from 'react';
import { Camera, Loader2, CheckCircle, AlertCircle, ImageIcon } from 'lucide-react';
import { processReceipt } from '../../hooks/useOCR';
import { parseReceiptText } from '../../utils/ocrParser';
import { savePriceEntry } from '../../db/localStore';

export default function ReceiptCamera({ onComplete }) {
  const [preview, setPreview] = useState(null); // New state for image preview

  const [state, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      const file = formData.get('receipt-image');
      if (!file || file.size === 0) return { error: "Please select an image first." };

      try {
        const rawText = await processReceipt(file);
        const items = parseReceiptText(rawText);
        
        if (items.length === 0) return { error: "No prices detected. Try a clearer photo." };

        for (const item of items) {
          await savePriceEntry(item);
        }

        setTimeout(() => onComplete(), 1500);
        return { success: true, count: items.length };
      } catch (err) {
        return { error: "OCR failed: " + err.message };
      }
    },
    { success: false }
  );

  // Function to handle the image selection and create a preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file)); // Creates a local temporary URL
    }
  };

  return (
    <div className="bento-card max-w-md mx-auto animate-in fade-in zoom-in duration-300">
      <form action={submitAction} className="space-y-6">
        
        {/* The Upload/Preview Area */}
        <div className="group relative flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl overflow-hidden min-h-[250px] hover:border-primary/50 transition-all">
          
          {preview ? (
            // Show the uploaded photo
            <div className="relative w-full h-full animate-in fade-in duration-500">
              <img 
                src={preview} 
                alt="Receipt Preview" 
                className="w-full h-64 object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <p className="text-xs text-primary font-bold uppercase tracking-wider">Image Captured</p>
              </div>
            </div>
          ) : (
            // Show the empty state
            <div className="p-12 flex flex-col items-center">
              <Camera size={40} className="text-zinc-500 mb-4 group-hover:text-primary transition-colors" />
              <p className="text-sm font-medium text-zinc-300 text-center">Tap to Scan or Upload</p>
            </div>
          )}

          <input 
            type="file" 
            name="receipt-image"
            accept="image/*" 
            capture="environment" 
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer z-10"
            disabled={isPending}
          />
        </div>

        {isPending && (
          <div className="flex items-center justify-center gap-3 text-primary py-2">
            <Loader2 className="animate-spin" size={20} />
            <span className="text-sm font-bold tracking-wide">ANALYZING RECEIPT...</span>
          </div>
        )}

        {state.error && (
          <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-3 text-danger">
            <AlertCircle size={20} />
            <span className="text-sm font-medium">{state.error}</span>
          </div>
        )}

        {state.success && (
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center gap-3 text-primary animate-in zoom-in">
            <CheckCircle size={20} />
            <span className="text-sm font-medium">Synced {state.count} items to local DB</span>
          </div>
        )}

        <button 
          type="submit"
          disabled={isPending || !preview}
          className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:brightness-110 disabled:opacity-30 transition-all shadow-lg shadow-primary/10"
        >
          {isPending ? 'Reading Data...' : 'Start Analysis'}
        </button>
      </form>
    </div>
  );
}