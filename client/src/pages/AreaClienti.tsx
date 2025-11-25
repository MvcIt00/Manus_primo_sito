import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { FileText, Calendar, MessageSquare, Settings, LogOut } from "lucide-react";
import { useLocation } from "wouter";

export default function AreaClienti() {
  const { user, logout, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Fetch user bookings
  const { data: bookings, isLoading: bookingsLoading } = trpc.bookings.myBookings.useQuery(
    {} as any,
    { enabled: isAuthenticated }
  );

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      setLocation("/");
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accesso Richiesto</CardTitle>
            <CardDescription>
              Devi essere autenticato per accedere all'area clienti
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-blue-900 hover:bg-blue-800">
              Accedi Ora
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">Area Clienti</h1>
              <p className="text-blue-100">Benvenuto, {user?.name}</p>
            </div>
            <Button
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-900"
              onClick={() => logoutMutation.mutate()}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Esci
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {/* Quick Stats */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Prenotazioni Attive</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {bookings?.filter((b) => b.status === "confirmed").length || 0}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Totale Prenotazioni</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{bookings?.length || 0}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Email</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">{user?.email}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Telefono</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">{user?.phone || "Non fornito"}</div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Card>
            <CardHeader>
              <CardTitle>Gestione Profilo e Prenotazioni</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="bookings" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="bookings" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="hidden sm:inline">Prenotazioni</span>
                  </TabsTrigger>
                  <TabsTrigger value="profile" className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline">Profilo</span>
                  </TabsTrigger>
                  <TabsTrigger value="messages" className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span className="hidden sm:inline">Messaggi</span>
                  </TabsTrigger>
                  <TabsTrigger value="documents" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span className="hidden sm:inline">Documenti</span>
                  </TabsTrigger>
                </TabsList>

                {/* Bookings Tab */}
                <TabsContent value="bookings" className="space-y-4 mt-6">
                  {bookingsLoading ? (
                    <p className="text-gray-500">Caricamento prenotazioni...</p>
                  ) : bookings && bookings.length > 0 ? (
                    <div className="space-y-4">
                      {bookings.map((booking) => (
                        <Card key={booking.id}>
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <div>
                                <CardTitle className="text-lg">
                                  Prenotazione #{booking.id}
                                </CardTitle>
                                <CardDescription>
                                  Tipo: {booking.serviceType}
                                </CardDescription>
                              </div>
                              <span
                                className={`px-3 py-1 rounded text-sm font-medium ${
                                  booking.status === "confirmed"
                                    ? "bg-green-100 text-green-800"
                                    : booking.status === "pending"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {booking.status}
                              </span>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-600">Data Inizio</p>
                                <p className="font-medium">
                                  {booking.startDate
                                    ? new Date(booking.startDate).toLocaleDateString("it-IT")
                                    : "Non specificata"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Data Fine</p>
                                <p className="font-medium">
                                  {booking.endDate
                                    ? new Date(booking.endDate).toLocaleDateString("it-IT")
                                    : "Non specificata"}
                                </p>
                              </div>
                            </div>
                            {booking.message && (
                              <div className="mt-4">
                                <p className="text-sm text-gray-600">Note</p>
                                <p className="text-gray-700">{booking.message}</p>
                              </div>
                            )}
                            <div className="mt-4 flex gap-2">
                              <Button variant="outline" size="sm">
                                Visualizza Dettagli
                              </Button>
                              <Button variant="outline" size="sm">
                                Modifica
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">Nessuna prenotazione trovata.</p>
                  )}
                </TabsContent>

                {/* Profile Tab */}
                <TabsContent value="profile" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Informazioni Personali</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Nome
                        </label>
                        <p className="text-gray-900">{user?.name}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email
                        </label>
                        <p className="text-gray-900">{user?.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Telefono
                        </label>
                        <p className="text-gray-900">{user?.phone || "Non fornito"}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Azienda
                        </label>
                        <p className="text-gray-900">{user?.company || "Non fornita"}</p>
                      </div>
                      <Button className="bg-blue-900 hover:bg-blue-800">
                        Modifica Profilo
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Messages Tab */}
                <TabsContent value="messages" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Messaggi</CardTitle>
                      <CardDescription>
                        Comunicazioni e notifiche dal nostro team
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-500">Nessun messaggio al momento.</p>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Documents Tab */}
                <TabsContent value="documents" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Documenti</CardTitle>
                      <CardDescription>
                        Fatture, contratti e documenti relativi alle tue prenotazioni
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-500">Nessun documento disponibile.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
