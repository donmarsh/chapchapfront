import LoadingWrapper from "@/components/Common/LoadingWrapper";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body>
        <LoadingWrapper>{children}</LoadingWrapper>
      </body>
    </html>
  );
} 