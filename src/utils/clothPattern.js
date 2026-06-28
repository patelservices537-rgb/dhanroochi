export const weaveStyle = (goldOpacity = 0.13, threadOpacity = 0.09) => ({
  backgroundImage: `
    repeating-linear-gradient(0deg, rgba(255,255,255,${threadOpacity}) 0 1px, transparent 1px 10px),
    repeating-linear-gradient(90deg, rgba(74,14,14,0.08) 0 1px, transparent 1px 12px),
    linear-gradient(135deg, rgba(201,168,76,${goldOpacity}), transparent 42%)
  `,
});

export const cardPatterns = [
  "repeating-linear-gradient(45deg, rgba(201,168,76,.16) 0 2px, transparent 2px 14px)",
  "radial-gradient(circle at 20% 20%, rgba(201,168,76,.2) 0 2px, transparent 3px), repeating-linear-gradient(90deg, rgba(255,255,255,.08) 0 1px, transparent 1px 11px)",
  "repeating-linear-gradient(135deg, rgba(224,123,57,.18) 0 3px, transparent 3px 18px)",
  "linear-gradient(45deg, rgba(201,168,76,.16) 25%, transparent 25% 75%, rgba(201,168,76,.16) 75%), linear-gradient(45deg, rgba(201,168,76,.16) 25%, transparent 25% 75%, rgba(201,168,76,.16) 75%)",
  "repeating-radial-gradient(circle at center, rgba(201,168,76,.16) 0 2px, transparent 2px 12px)",
];
