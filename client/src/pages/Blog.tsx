import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Search, Calendar, User } from "lucide-react";
import { useState } from "react";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch blog posts
  const { data: blogPosts, isLoading } = trpc.blog.recent.useQuery({ limit: 20 } as any);

  const filteredPosts = blogPosts?.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Blog Tecnico</h1>
          <p className="text-blue-100">
            Guide, comparativi, normative e consigli pratici sul mondo dei carrelli elevatori
          </p>
        </div>
      </div>

      {/* Search Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Cerca articoli..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-3 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Caricamento articoli...</p>
            </div>
          ) : filteredPosts && filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="hover:shadow-lg transition-shadow flex flex-col"
                >
                  {post.image && (
                    <div className="w-full h-48 bg-gray-200 rounded-t-lg overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                      {post.publishedAt && (
                        <>
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(post.publishedAt).toLocaleDateString("it-IT")}
                          </span>
                        </>
                      )}
                      {post.author && (
                        <>
                          <span>•</span>
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </>
                      )}
                    </div>
                    <CardTitle className="text-lg">{post.title}</CardTitle>
                    {post.category && (
                      <div className="inline-block mt-2">
                        <span className="text-xs bg-blue-100 text-blue-900 px-2 py-1 rounded">
                          {post.category}
                        </span>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-gray-600 text-sm mb-4 flex-1">
                      {post.excerpt || post.content?.substring(0, 150)}
                    </p>
                    <Button variant="link" className="text-blue-900 p-0 justify-start">
                      Leggi Articolo →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">
                {searchTerm
                  ? "Nessun articolo trovato. Prova una ricerca diversa."
                  : "Nessun articolo disponibile al momento."}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Categorie Articoli</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">Guide Tecniche</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Guide dettagliate su come scegliere e utilizzare i carrelli elevatori
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">Comparativi</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Confronti tra diversi modelli e marchi di carrelli elevatori
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">Normative</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Informazioni sulle normative di sicurezza e leggi vigenti
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">News</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Ultime novità e aggiornamenti dal settore della movimentazione
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Rimani Aggiornato</h2>
            <p className="text-blue-100 mb-6">
              Iscriviti alla nostra newsletter per ricevere i nuovi articoli direttamente nella tua
              casella di posta
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="La tua email"
                className="flex-1"
              />
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
                Iscriviti
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
