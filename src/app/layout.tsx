import LoadingWrapper from "@/components/Common/LoadingWrapper";
import { Roboto } from 'next/font/google'
import { Lato } from 'next/font/google';


const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'], // Add weights you need
  variable: '--font-roboto', // This is optional but helpful for Tailwind
})
const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'], // optional weights
  variable: '--font-lato', // optional custom property
  display: 'swap',
});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true} className={lato.variable}>
      <body>
        <LoadingWrapper>{children}</LoadingWrapper>
      </body>
    </html>
  );
} 