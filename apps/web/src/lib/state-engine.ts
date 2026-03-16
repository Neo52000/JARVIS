const fallbackMap: Record<string, string> = {
  idle: "idle.mp4",
  listening: "listen.mp4",
  thinking: "think.mp4",
  speaking: "speak.mp4",
  alert: "alert.mp4",
  offline: "offline.mp4"
};

export function getAnimationForState(state: string) {
  return fallbackMap[state] || fallbackMap.idle;
}
