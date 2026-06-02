export const speak = (message: string, enabled: boolean) => {
  if (!enabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.rate = 1.05;
  utterance.pitch = 1.08;
  utterance.volume = 0.58;
  window.speechSynthesis.speak(utterance);
};
