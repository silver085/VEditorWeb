export const metadata = { title: "V-Editor Web" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui', margin:0 }}>
        <div style={{ padding: 16, display: 'grid', gap: 16 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
