import JSZip from "jszip";

export async function extractZipSourceFiles(file: File) {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const entries = Object.values(zip.files)
    .filter((entry) => !entry.dir)
    .filter((entry) => /\.(ts|tsx|js|jsx|py|go|rs|java|prisma|sql|css|md)$/.test(entry.name))
    .slice(0, 150);

  return Promise.all(
    entries.map(async (entry) => ({
      path: entry.name,
      content: await entry.async("string")
    }))
  );
}
