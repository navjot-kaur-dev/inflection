export const parseReceiptText = (text) => {
  const lines = text.split('\n');
  const items = [];
  
  /**
   * THE REGEX BREAKDOWN:
   * (?:\d+\s+)?  -> Optional: ignore a number at the start (the quantity)
   * ([A-Za-z\s]+) -> Capture: The Item Name (letters and spaces)
   * .+?          -> Ignore: the dots or spaces in the middle
   * (\d+\.\d{2}) -> Capture: The Price (number with two decimals)
   */
  const priceRegex = /(?:\d+\s+)?([A-Za-z\s]+).+?(\d+\.\d{2})/;

  lines.forEach(line => {
    const match = line.match(priceRegex);
    
    // Words we definitely don't want to treat as grocery items
    const forbidden = ['total', 'cash', 'change', 'tax', 'supermarket', 'green'];
    
    if (match) {
      const name = match[1].trim();
      const price = parseFloat(match[2]);

      // Only add if the name isn't a "forbidden" word and isn't empty
      if (name && !forbidden.some(word => name.toLowerCase().includes(word))) {
        items.push({
          id: crypto.randomUUID(),
          name: name.toUpperCase(), // Clean look for the table
          price: price,
          date: new Date().toISOString()
        });
      }
    }
  });

  return items;
};