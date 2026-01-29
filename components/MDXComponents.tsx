import { slugify } from '@/lib/utils';

export const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 id={slugify(props.children?.toString() ?? '')} {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 id={slugify(props.children?.toString() ?? '')} {...props} />
  )
};
