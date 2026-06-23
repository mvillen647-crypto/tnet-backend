function detectAI(text) {
  let score = 0;

  const patterns = [
    "as an ai",
    "i cannot",
    "in conclusion",
    "furthermore",
    "based on the information",
    "it is important to note"
  ];

  const lower = text.toLowerCase();

  patterns.forEach(p => {
    if (lower.includes(p)) score += 10;
  });

  if (text.length > 800) score += 15;

  return {
    score,
    result: score >= 20 ? "AI" : "HUMAN"
  };
}

module.exports = detectAI;
