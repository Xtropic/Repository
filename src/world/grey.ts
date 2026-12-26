// God Lee: where the Armada has drained the colour away, and who is grey (story audit, round 2, fault 3). The story turns
// the light to "ash" when a place goes grey and back again when it's mended; people who are themselves (Lee, Charlee,
// Kade, the council) keep their colour everywhere. The Gloam's own painting is grey already, all but the red pennants.
import type { Flags } from "../story/story";

const DRAINED = /^gl-(greyvillage|in-grey\d|doors|keep|arena)$/;
export const greyPlace = (map: string, f: Flags): boolean => f.light === "ash" && (DRAINED.test(map) || (map === "gl-puddlebrook" && f.stage === "g10") || (map === "gl-lighthouse" && (f.stage === "g79" || f.stage === "g80"))); // the square while the scouts are in it; the lighthouse the morning after the raid
export function greyPerson(id: string, map: string, f: Flags): boolean {
  if (id === "cage-pip") return true; // the little grey girl in the cage
  if (id === "hetty") return !f.glGaveHetty; // she gave her light away: only a gift brings it back
  if (map === "gl-puddlebrook") return greyPlace(map, f) && /^(baker|fisher|kid)$/.test(id); // the scouts' first grey: the little girl's yellow coat goes too (Mo runs for the box, still herself)
  if (map === "gl-gloam") return id.startsWith("gloam-grey");
  return /^gl-(greyvillage|in-grey\d)$/.test(map) && f.light === "ash" && !id.startsWith("kade");
}
