import fs from 'fs';
import path from 'path';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/MDXComponents';

const contentRoot = path.join(process.cwd(), 'content');

type ContentGroup = 'publications' | 'channel' | 'pages';

export function getMdxFile(slug: string, group: ContentGroup) {
  const filePath = path.join(contentRoot, group, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`MDX file not found: ${filePath}`);
  }
  return filePath;
}

export function getMdxContent(slug: string, group: ContentGroup) {
  const filePath = getMdxFile(slug, group);
  return fs.readFileSync(filePath, 'utf8');
}

export function renderMdx(slug: string, group: ContentGroup) {
  const source = getMdxContent(slug, group);
  return <MDXRemote source={source} components={mdxComponents} />;
}

export function listMdxSlugs(group: ContentGroup) {
  const dir = path.join(contentRoot, group);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace('.mdx', ''));
}
