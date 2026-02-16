import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">GULF NEWS</h3>
            <p className="text-gray-400 text-sm">
              Your trusted source for news from the UAE and around the world.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Sections</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/uae" className="hover:text-white">UAE</Link></li>
              <li><Link href="/world" className="hover:text-white">World</Link></li>
              <li><Link href="/business" className="hover:text-white">Business</Link></li>
              <li><Link href="/sports" className="hover:text-white">Sports</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} GULF NEWS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
