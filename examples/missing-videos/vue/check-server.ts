export async function getThumbnail(id: string): Promise<Uint8Array | null> {
  const response = await fetch(`https://vumbnail.com/${id}.jpg`);
  const name = response.headers.get("content-disposition") ?? "";
  if (!response.ok || name.includes("error.jpg") || name.includes("locked.jpg")) {
    return null;
  }
  return new Uint8Array(await response.arrayBuffer());
}
