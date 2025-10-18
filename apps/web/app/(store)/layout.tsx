export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="p-4 border-b">Bottle Bazaar</header>
        <main className="p-4 max-w-5xl mx-auto">{children}</main>
        <footer className="p-8 text-sm text-center text-gray-500">© {new Date().getFullYear()} Bottle Bazaar</footer>
      </body>
    </html>
  )
}