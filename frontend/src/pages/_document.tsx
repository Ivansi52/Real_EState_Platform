import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Real Estate Platform - Find your perfect home" />
        <meta name="keywords" content="real estate, property, home, apartment, house" />
        <meta name="author" content="Real Estate Platform Team" />
        <meta property="og:title" content="Real Estate Platform" />
        <meta property="og:description" content="Find your perfect home with our comprehensive real estate platform" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Real Estate Platform" />
        <meta name="twitter:description" content="Find your perfect home with our comprehensive real estate platform" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}