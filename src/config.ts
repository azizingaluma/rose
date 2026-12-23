/* Edit everything here. */
const p = (n: number) => `/images/gallery/rose-0${n}.jpg`;
export const thumb = (src: string) => src.replace(/\.jpg$/, "-sm.jpg");
export const portraits = { call: p(2), cover: p(1), letter: p(7), career: p(3), closing: p(4), final: p(5) };
/* Add, remove or reorder. Every photo needs a name.jpg and a name-sm.jpg */
export const photos = [
  "A little reminder of how beautiful you are.", "The energy speaks for itself.", "A star in her own right.",
  "Unapologetically Rose.", "Confidence looks good on you.", "Effortlessly iconic.", "More than meets the eye.",
].map((caption, i) => ({ src: p(i + 1), caption }));
export const extraCaptions = ["A moment worth remembering.", "Beauty with a purpose.", "A masterpiece in progress."];
export type Project = { title: string; artist?: string; image?: string; video?: string; date?: string; description?: string };
/* Real projects only. The list stays hidden while empty. */
export const career: Project[] = [];
export const audio = { ringtone: "", voice: "/audio/birthday.mp3", music: "", paper: "" };
export const links = { business: "", share: "" };
