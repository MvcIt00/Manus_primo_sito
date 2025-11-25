import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function Contatti() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    formType: "contact" as const,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const createContactMutation = trpc.contacts.create.useMutation({
    onSuccess: () => {
      toast.success("Messaggio inviato con successo! Ti contatteremo presto.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
        formType: "contact",
      });
      setIsSubmitting(false);
    },
    onError: (error) => {
      toast.error("Errore nell'invio del messaggio. Riprova più tardi.");
      setIsSubmitting(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    createContactMutation.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      company: formData.company || undefined,
      subject: formData.subject || undefined,
      message: formData.message,
      formType: formData.formType,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Contatti</h1>
          <p className="text-blue-100">Siamo qui per aiutarti. Contattaci oggi stesso!</p>
        </div>
      </div>

      {/* Contact Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card>
              <CardHeader>
                <Phone className="w-8 h-8 text-blue-900 mb-4" />
                <CardTitle>Telefono</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">+39 0586 XXX XXX</p>
                <p className="text-sm text-gray-500 mt-2">Disponibili 24/7</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Mail className="w-8 h-8 text-blue-900 mb-4" />
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">info@carrellelevatori.it</p>
                <p className="text-sm text-gray-500 mt-2">Risposta entro 24 ore</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <MapPin className="w-8 h-8 text-blue-900 mb-4" />
                <CardTitle>Indirizzo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Livorno, Toscana</p>
                <p className="text-sm text-gray-500 mt-2">Visita il nostro showroom</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Invia un Messaggio</CardTitle>
                <CardDescription>
                  Compila il form sottostante e ti contatteremo al più presto
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Il tuo nome"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tua@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefono
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+39 XXX XXX XXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Azienda
                      </label>
                      <Input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Nome azienda"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo di Richiesta
                    </label>
                    <Select
                      value={formData.formType}
                      onValueChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          formType: value as typeof formData.formType,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleziona tipo di richiesta" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="contact">Contatto Generale</SelectItem>
                        <SelectItem value="quote">Richiesta Preventivo</SelectItem>
                        <SelectItem value="trial">Prova Prodotto</SelectItem>
                        <SelectItem value="course">Iscrizione Corso</SelectItem>
                        <SelectItem value="other">Altro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Oggetto
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Oggetto del messaggio"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Messaggio *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Scrivi il tuo messaggio..."
                      rows={6}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-900 hover:bg-blue-800"
                  >
                    {isSubmitting ? "Invio in corso..." : "Invia Messaggio"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Contattaci Rapidamente</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <MessageSquare className="w-8 h-8 text-blue-900 mx-auto mb-4" />
                <CardTitle>WhatsApp</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Contattaci via WhatsApp per una risposta veloce</p>
                <Button variant="outline" className="text-blue-900">
                  Apri WhatsApp
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Phone className="w-8 h-8 text-blue-900 mx-auto mb-4" />
                <CardTitle>Chiama Direttamente</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Parla con un nostro esperto al telefono</p>
                <Button variant="outline" className="text-blue-900">
                  Chiama Ora
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <MapPin className="w-8 h-8 text-blue-900 mx-auto mb-4" />
                <CardTitle>Visita Showroom</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Vieni a visitare il nostro showroom a Livorno</p>
                <Button variant="outline" className="text-blue-900">
                  Indicazioni
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
