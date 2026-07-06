/** Consistent max-width wrapper for form/detail pages. */
export default function PageShell({ children, width = 'xl' }) {
  const max = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl', '2xl': 'max-w-2xl', full: 'max-w-full' };
  return <section className={`mx-auto w-full ${max[width] || max.xl}`}>{children}</section>;
}
