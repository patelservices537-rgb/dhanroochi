export const weaveStyle = (goldOpacity = 0.13, threadOpacity = 0.09) => ({
  backgroundImage: `
    radial-gradient(ellipse at 18% 18%, rgba(255,255,255,${threadOpacity + 0.08}), transparent 28%),
    radial-gradient(ellipse at 76% 82%, rgba(201,168,76,${goldOpacity}), transparent 32%),
    linear-gradient(135deg, rgba(201,168,76,${goldOpacity}), transparent 42%)
  `,
});

export const cardPatterns = [
  "radial-gradient(ellipse at 20% 18%, rgba(255,249,239,.18), transparent 34%), radial-gradient(ellipse at 82% 76%, rgba(201,168,76,.2), transparent 36%)",
  "radial-gradient(circle at 20% 20%, rgba(201,168,76,.22), transparent 18%), radial-gradient(ellipse at 70% 82%, rgba(255,249,239,.12), transparent 28%)",
  "radial-gradient(ellipse at 72% 18%, rgba(224,123,57,.2), transparent 30%), radial-gradient(ellipse at 22% 78%, rgba(201,168,76,.14), transparent 34%)",
  "radial-gradient(ellipse at 30% 24%, rgba(201,168,76,.2), transparent 26%), radial-gradient(ellipse at 72% 70%, rgba(13,59,54,.22), transparent 32%)",
  "radial-gradient(circle at center, rgba(201,168,76,.18), transparent 34%), radial-gradient(ellipse at 18% 78%, rgba(255,249,239,.12), transparent 28%)",
];
