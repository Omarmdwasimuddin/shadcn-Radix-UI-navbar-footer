import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50 mt-10">
      <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="font-bold text-lg">MyBrand</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Building modern web applications with best practices.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Contact</h3>
          <p className="text-sm mt-2">Email: support@mybrand.com</p>
        </div>
      </div>

      <div className="border-t py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MyBrand. All rights reserved.
      </div>
    </footer>
  );
}