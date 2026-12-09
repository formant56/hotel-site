import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"
import { hotelPhone } from "@/lib/contact"

export function Footer() {
  const navigation = {
    explore: [
      { name: "Rooms", href: "/rooms" },
      { name: "Amenities", href: "/amenities" },
      { name: "Gallery", href: "/gallery" },
    ],
    about: [
      { name: "About Us", href: "/about" },
      { name: "Location", href: "/location" },
      { name: "FAQs", href: "/faqs" },
      { name: "Contact", href: "/contact" },
    ],
  }

  return (
    <footer id="contact" className="scroll-mt-24 bg-[#f5f0eb] border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-light tracking-wide text-gray-900">
              Hotel
            </Link>
            <p className="mt-4 text-sm text-gray-600 font-light max-w-md">
              A promise of well-being. Experience luxury, tranquility, and exceptional hospitality
              in our exclusive retreat.
            </p>
            <a href={hotelPhone.href} className="mt-4 inline-block text-sm text-gray-700 hover:underline">
              {hotelPhone.label}
            </a>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-4">Explore</h3>
            <ul className="space-y-3">
              {navigation.explore.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-4">About</h3>
            <ul className="space-y-3">
              {navigation.about.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm font-light text-gray-600 text-center">
            &copy; {new Date().getFullYear()} Hotel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
