export function parseContent(raw, path) {
  const match = raw.match(/^\+\+\+\r?\n([\s\S]*?)\r?\n\+\+\+\r?\n/);
  if (!match) throw new Error(`Missing article metadata: ${path}`);
  const meta = Object.fromEntries([...match[1].matchAll(/^(\w+)\s*=\s*["']?(.*?)["']?\s*$/gm)].map(([, key, value]) => [key, value]));
  return { ...meta, body: raw.slice(match[0].length), type: path.includes('/posts/') ? 'posts' : 'projects', minutes: Math.max(1, Math.ceil(raw.slice(match[0].length).split(/\s+/).length / 200)) };
}
