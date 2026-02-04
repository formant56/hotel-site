import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2940')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-gray-900 mb-6">
            A Promise of Well-Being
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-700 mb-8 max-w-2xl mx-auto">
            Experience luxury, tranquility, and exceptional hospitality in our exclusive retreat
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white px-8">
              Explore Rooms
            </Button>
            <Button size="lg" variant="outline" className="border-gray-900 text-gray-900 hover:bg-gray-50 px-8">
              Book Your Stay
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-6">
              Your Sanctuary Awaits
            </h2>
            <p className="text-lg font-light text-gray-600 leading-relaxed">
              Nestled in a serene location, our hotel offers an unparalleled experience where
              luxury meets tranquility. Every detail has been thoughtfully designed to ensure
              your comfort and rejuvenation.
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Preview Section */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gray-900">Accommodations</Badge>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              Exquisite Rooms & Suites
            </h2>
            <p className="text-lg font-light text-gray-600 max-w-2xl mx-auto">
              Choose from our carefully curated selection of rooms and suites, each designed
              to provide the perfect retreat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Deluxe Room", description: "Elegant comfort with modern amenities", image: "photo-1611892440504-42a792e24d32" },
              { name: "Premium Suite", description: "Spacious luxury with stunning views", image: "photo-1582719478250-c89cae4dc85b" },
              { name: "Executive Villa", description: "Ultimate privacy and exclusivity", image: "photo-1591088398332-8a7791972843" },
            ].map((room) => (
              <Card key={room.name} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/${room.image}?q=80&w=800')] bg-cover bg-center opacity-80" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-light text-gray-900 mb-2">{room.name}</h3>
                  <p className="text-sm font-light text-gray-600 mb-4">{room.description}</p>
                  <Link href="/rooms" className="text-sm font-medium text-gray-900 hover:underline">
                    View Details →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/rooms">
              <Button size="lg" variant="outline" className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
                View All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gray-900">Experience</Badge>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              World-Class Amenities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Wellness Spa", description: "Rejuvenate your body and mind" },
              { title: "Fine Dining", description: "Exquisite culinary experiences" },
              { title: "Infinity Pool", description: "Breathtaking views and relaxation" },
              { title: "Fitness Center", description: "State-of-the-art equipment" },
            ].map((amenity) => (
              <Card key={amenity.title} className="border-0 bg-gray-50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-light text-gray-900 mb-2">{amenity.title}</h3>
                  <p className="text-sm font-light text-gray-600">{amenity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/amenities">
              <Button size="lg" variant="outline" className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
                Discover All Amenities
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-gray-900 to-gray-800 text-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-light mb-6">
            Begin Your Journey
          </h2>
          <p className="text-lg md:text-xl font-light text-gray-300 mb-8 max-w-2xl mx-auto">
            Reserve your stay and discover a world where luxury and tranquility converge
          </p>
          <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-8">
            Book Now
          </Button>
        </div>
      </section>
    </div>
  )
}
