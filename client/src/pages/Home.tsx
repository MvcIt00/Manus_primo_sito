import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { SERVICES, MAIN_CITIES, BRANDS, APP_TITLE } from "@/const";
import { Link } from "wouter";
import { Truck, ShoppingCart, Wrench, BookOpen, MapPin, Star, Award, Users } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Fetch data
  const { data: products } = trpc.products.list.useQuery({} as any);
  const { data: brands } = trpc.brands.list.useQuery({} as any);
  const { data: blogPosts } = trpc.blog.recent.useQuery({ limit: 3 } as any);
  const { data: testimonials } = trpc.testimonials.featured.useQuery({ limit: 6 } as any);

  const getServiceIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Truck: <Truck className="w-8 h-8" />,
      ShoppingCart: <ShoppingCart className="w-8 h-8" />,
      Wrench: <Wrench className="w-8 h-8" />,
      BookOpen: <BookOpen className="w-8 h-8" />,
    };
    return icons[iconName] || null;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-900">Carrelli Elevatori</div>
          <nav className="hidden md:flex gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-900">
              Home
            </Link>
            <Link href="/prodotti" className="text-gray-700 hover:text-blue-900">
              Prodotti
            </Link>
            <Link href="/servizi" className="text-gray-700 hover:text-blue-900">
              Servizi
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-blue-900">
              Blog
            </Link>
            <Link href="/contatti" className="text-gray-700 hover:text-blue-900">
              Contatti
            </Link>
          </nav>
          <div className="flex gap-2">
            {isAuthenticated ? (
              <div className="text-sm text-gray-600">Benvenuto, {user?.name}</div>
            ) : (
              <Button variant="outline" size="sm">
                Accedi
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Noleggio, Vendita e Assistenza Carrelli Elevatori
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              30 anni di esperienza nel settore. Zero costi imprevisti col noleggio. Assistenza 24h. Prova usato 2 settimane.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
                Richiedi Preventivo
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-900">
                Scopri Catalogo
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-900">
                Prova Prodotto
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">I Nostri Servizi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <Card
                key={service.slug}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedService(service.slug)}
              >
                <CardHeader>
                  <div className="text-blue-900 mb-4">{getServiceIcon(service.icon)}</div>
                  <CardTitle>{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="text-blue-900 p-0">
                    Scopri di più →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">I Nostri Marchi</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
            {brands?.slice(0, 5).map((brand) => (
              <div key={brand.id} className="text-center">
                <div className="text-lg font-bold text-gray-800">{brand.name}</div>
                {brand.isMainBrand && (
                  <div className="text-xs text-yellow-600 font-semibold mt-2">PRINCIPALE</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Award className="w-12 h-12 text-blue-900 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-900">30+</div>
              <div className="text-gray-600">Anni di Esperienza</div>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-blue-900 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-900">1000+</div>
              <div className="text-gray-600">Clienti Soddisfatti</div>
            </div>
            <div className="text-center">
              <Star className="w-12 h-12 text-blue-900 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-900">4.9/5</div>
              <div className="text-gray-600">Valutazione Media</div>
            </div>
            <div className="text-center">
              <MapPin className="w-12 h-12 text-blue-900 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-900">5+</div>
              <div className="text-gray-600">Città Servite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Prodotti in Evidenza</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products?.slice(0, 3).map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription>{product.description?.substring(0, 100)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    {product.liftCapacity && (
                      <div className="text-sm text-gray-600">
                        Portata: {product.liftCapacity} kg
                      </div>
                    )}
                    {product.maxHeight && (
                      <div className="text-sm text-gray-600">
                        Altezza: {product.maxHeight} cm
                      </div>
                    )}
                  </div>
                  <Button variant="outline" className="w-full">
                    Scopri Dettagli
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Ultime Notizie dal Blog</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts?.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription>{post.excerpt?.substring(0, 100)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="text-blue-900 p-0">
                    Leggi Articolo →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Cosa Dicono i Nostri Clienti</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials?.map((testimonial) => (
              <Card key={testimonial.id}>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.clientName}</CardTitle>
                  <CardDescription>{testimonial.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto a Iniziare?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contattaci oggi per ricevere un preventivo personalizzato
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
              Richiedi Preventivo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-900"
            >
              Contattaci
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Carrelli Elevatori</h3>
              <p className="text-gray-400 text-sm">
                30 anni di esperienza nel noleggio, vendita e assistenza di carrelli elevatori.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Servizi</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/servizi/${service.slug}`} className="hover:text-white">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Città</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {MAIN_CITIES.map((city) => (
                  <li key={city.slug}>
                    <Link href={`/città/${city.slug}`} className="hover:text-white">
                      {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contatti</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Tel: +39 0586 XXX XXX</p>
                <p>Email: info@carrellelevatori.it</p>
                <p>Livorno, Toscana</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Carrelli Elevatori. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
