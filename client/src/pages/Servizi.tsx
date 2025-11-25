import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, ShoppingCart, Wrench, BookOpen, CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function Servizi() {
  const services = [
    {
      icon: Truck,
      title: "Noleggio Carrelli Elevatori",
      slug: "noleggio",
      description:
        "Soluzioni di noleggio flessibili per tutte le esigenze. Zero costi imprevisti, manutenzione inclusa, assistenza 24/7.",
      benefits: [
        "Noleggio giornaliero, settimanale, mensile",
        "Manutenzione e assistenza incluse",
        "Ampia flotta di modelli disponibili",
        "Consegna rapida in tutta la Toscana",
        "Nessun costo di manutenzione",
        "Assicurazione inclusa",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Vendita Carrelli Elevatori",
      slug: "vendita",
      description:
        "Vendita di carrelli elevatori nuovi e usati. Marchi leader del settore con garanzia e supporto tecnico.",
      benefits: [
        "Carrelli nuovi e usato garantito",
        "Marchi CAT, EP Equipment, Heli e altri",
        "Prova su strada 2 settimane",
        "Finanziamento disponibile",
        "Garanzia fino a 3 anni",
        "Supporto tecnico post-vendita",
      ],
    },
    {
      icon: Wrench,
      title: "Assistenza e Manutenzione",
      slug: "assistenza",
      description:
        "Servizi di manutenzione preventiva e riparazioni. Interventi rapidi con tecnici qualificati.",
      benefits: [
        "Assistenza 24/7 in emergenza",
        "Manutenzione preventiva programmata",
        "Ricambi originali garantiti",
        "Tecnici certificati e qualificati",
        "Interventi rapidi e efficienti",
        "Contratti di manutenzione personalizzati",
      ],
    },
    {
      icon: BookOpen,
      title: "Corsi di Formazione",
      slug: "corsi",
      description:
        "Corsi di formazione per carrellisti. Lezioni frontali con certificazione riconosciuta.",
      benefits: [
        "Corso base e avanzato",
        "Certificazione riconosciuta",
        "Lezioni pratiche e teoriche",
        "Piccoli gruppi (max 15 persone)",
        "Istruttori esperti e certificati",
        "Materiale didattico incluso",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">I Nostri Servizi</h1>
          <p className="text-blue-100">
            Soluzioni complete per il noleggio, la vendita e l'assistenza di carrelli elevatori
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.slug} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <Icon className="w-8 h-8 text-blue-900 mb-4" />
                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base mt-4">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-blue-900 hover:bg-blue-800"
                        onClick={() => {
                          // Navigate to service detail
                        }}
                      >
                        Scopri Dettagli
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Richiedi Info
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Perché Scegliere Noi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">30+ Anni di Esperienza</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Tre decenni di esperienza nel settore della movimentazione e dei carrelli elevatori.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Assistenza 24/7</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Supporto tecnico disponibile 24 ore su 24, 7 giorni su 7 per emergenze.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Prezzi Competitivi</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Prezzi trasparenti e competitivi senza costi nascosti. Finanziamento disponibile.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Flotta Moderna</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Carrelli elevatori nuovi e ben mantenuti da marchi leader del settore.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Copertura Territoriale</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Servizi disponibili a Livorno, Pisa, Lucca, Grosseto, Massa-Carrara e isole.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tecnici Qualificati</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Team di tecnici certificati e con esperienza nel settore della movimentazione.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Hai Domande sui Nostri Servizi?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contattaci oggi per ricevere una consulenza gratuita
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
              Richiedi Consulenza
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-900"
            >
              <Link href="/contatti">Contattaci</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
