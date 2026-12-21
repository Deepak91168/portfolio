import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const routes = { about: '#about', contact: '#contact', posts: '#writing', projects: '#projects', tags: '#writing', categories: '#writing' };
for (const type of ['posts', 'projects']) {
  for (const file of await readdir(`content/${type}`)) {
    const source = await readFile(`content/${type}/${file}`, 'utf8');
    const slug = source.match(/^slug\s*=\s*["'](.+?)["']/m)?.[1];
    if (slug) routes[`${type}/${slug}`] = `#/${type}/${slug}`;
  }
}
for (const [path, hash] of Object.entries(routes)) {
  await mkdir(join('dist', path), { recursive: true });
  const url = `/portfolio/${hash}`;
  await writeFile(join('dist', path, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${url}"><title>Deepak Singh</title><script>location.replace(${JSON.stringify(url)})</script></head><body><a href="${url}">Continue to Deepak Singh’s portfolio</a></body></html>`);
}
await writeFile('dist/.nojekyll', '');
