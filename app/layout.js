import '../src/styles.css';

export const metadata = {
  title: 'Fullstack Studio',
  description: 'A practice-first fullstack learning studio with a built-in code editor.'
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}

