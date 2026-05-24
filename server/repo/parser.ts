export type ParsedFile = {
  path: string;
  language: string;
  size: number;
  exports: string[];
  imports: string[];
};

const extensionLanguageMap: Record<string, string> = {
  ".ts": "TypeScript",
  ".tsx": "TypeScript React",
  ".js": "JavaScript",
  ".jsx": "JavaScript React",
  ".py": "Python",
  ".go": "Go",
  ".rs": "Rust",
  ".java": "Java",
  ".rb": "Ruby",
  ".php": "PHP",
  ".prisma": "Prisma",
  ".sql": "SQL",
  ".css": "CSS"
};

export function detectLanguage(path: string) {
  const extension = Object.keys(extensionLanguageMap).find((key) => path.endsWith(key));
  return extension ? extensionLanguageMap[extension] : "Text";
}

export function parseFile(path: string, content: string): ParsedFile {
  const imports = Array.from(content.matchAll(/import\s+.*?from\s+["'](.+?)["']/g)).map((match) => match[1]);
  const exports = Array.from(content.matchAll(/export\s+(?:const|function|class|type|interface)\s+([A-Za-z0-9_]+)/g)).map(
    (match) => match[1]
  );

  return {
    path,
    language: detectLanguage(path),
    size: Buffer.byteLength(content),
    exports,
    imports
  };
}

export type TreeSitterAdapter = {
  parse: (path: string, content: string) => Promise<ParsedFile>;
  supportedLanguages: string[];
};

export async function parseWithTreeSitterAdapter(
  adapter: TreeSitterAdapter | undefined,
  path: string,
  content: string
) {
  if (!adapter) {
    return parseFile(path, content);
  }

  return adapter.parse(path, content);
}
