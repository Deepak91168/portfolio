export const headingId = line => `section-${line}`;

export function getArticleHeadings(markdown) {
  let fence = null;
  const headings = [];
  markdown.split('\n').forEach((line, index) => {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      return;
    }
    if (fence) return;
    const match = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (match) headings.push({
      id: headingId(index + 1),
      level: match[1].length,
      text: match[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, ''),
    });
  });
  return headings;
}
