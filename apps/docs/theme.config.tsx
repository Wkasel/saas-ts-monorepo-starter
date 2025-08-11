export default {
  project: {
    link: 'https://github.com/national-ag/national-ag-core/', // GitHub link in the navbar
  },
  docsRepositoryBase:
    'https://github.com/national-ag/national-ag-core/blob/master', // base URL for the docs repository
  getNextSeoProps: () => ({ titleTemplate: '%s – Nextra' }),
  navigation: true,
  darkMode: true,
  footer: {
    text: `©${new Date().getFullYear()} - All Rights Reserved,  National Ag Finance, Inc .`,
  },
  editLink: {
    text: 'Edit this page on GitHub',
  },
  logo: (
    <>
      <span>National Ag Finance Docs</span>
    </>
  ),
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="National Ag Finance: Docs" />
      <meta name="og:title" content="National Ag Fiannce: Docs" />
    </>
  ),
  primaryHue: {
    dark: 204,
    light: 212,
  },
};
