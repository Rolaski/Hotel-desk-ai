let context: AudioContext | undefined;

/** A short brass "ding", synthesised so there is no audio file to download. */
export function playBell() {
  context ??= new AudioContext();
  void context.resume();
  const now = context.currentTime;
  const output = context.createGain();
  output.gain.value = 0.16;
  output.connect(context.destination);

  // [frequency ratio, loudness, seconds to decay]
  const partials = [[1, 1, 1.9], [2.41, 0.5, 1.1], [3.92, 0.26, 0.6], [5.83, 0.14, 0.3]] as const;
  for (const [ratio, loudness, decay] of partials) {
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.frequency.value = 1960 * ratio;
    volume.gain.setValueAtTime(0, now);
    volume.gain.linearRampToValueAtTime(loudness, now + 0.003);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    tone.connect(volume).connect(output);
    tone.start(now);
    tone.stop(now + decay);
  }
}
