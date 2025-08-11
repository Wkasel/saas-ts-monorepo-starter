import { generateStaticParamsFor, importPage } from 'nextra/pages';
import type { ReactNode } from 'react';
import { useMDXComponents as getMDXComponents } from '../../mdx-components';

interface PageProps {
  params: Promise<{ mdxPath?: string[] }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

// Default wrapper component if none is provided
function DefaultWrapper({
  children,
  // Accept but ignore additional props that might be passed
  ...props
}: {
  children: ReactNode;
  [key: string]: unknown;
}) {
  return <>{children}</>;
}

export const generateStaticParams = generateStaticParamsFor('mdxPath');

export async function generateMetadata(props: PageProps) {
  const params = await props.params;
  const { metadata } = await importPage(params.mdxPath || []);
  return metadata || {};
}

export default async function Page(props: PageProps) {
  const params = await props.params;
  const mdxPath = params.mdxPath || [];

  try {
    const result = await importPage(mdxPath);
    const { default: MDXContent, toc, metadata } = result;

    if (!MDXContent) {
      return <div>Page not found</div>;
    }

    // Get wrapper component with fallback
    const components = getMDXComponents();
    const Wrapper = components.wrapper || DefaultWrapper;

    return (
      <Wrapper toc={toc} metadata={metadata}>
        <MDXContent {...props} params={params} />
      </Wrapper>
    );
  } catch (error) {
    console.error('Error loading page:', mdxPath, error);
    return <div>Error loading page</div>;
  }
}
