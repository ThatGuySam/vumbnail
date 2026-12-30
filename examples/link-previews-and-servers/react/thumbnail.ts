/**
 * Downloads a video's picture. Returns null when there is none.
 *
 * @see {@link https://vumbnail.com/docs/link-previews-and-servers/?lang=react Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export async function getThumbnail(id: string): Promise<Uint8Array | null> {
  const response = await fetch(`https://vumbnail.com/${id}.jpg`);
  const name = response.headers.get("content-disposition") ?? "";
  if (!response.ok || name.includes("error.jpg") || name.includes("locked.jpg")) {
    return null;
  }
  return new Uint8Array(await response.arrayBuffer());
}
