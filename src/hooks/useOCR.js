import { createWorker } from 'tesseract.js';

export const processReceipt = async (imageFile) => {
  // 2026 Best Practice: Log progress to see what's happening
  const worker = await createWorker('eng', 1, {
    logger: m => console.log(m.status, Math.round(m.progress * 100) + "%"), 
  });
  
  try {
    const { data: { text } } = await worker.recognize(imageFile);
    await worker.terminate();
    return text;
  } catch (err) {
    console.error("OCR Error:", err);
    await worker.terminate();
    throw err;
  }
};