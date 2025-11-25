import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Search, Filter } from "lucide-react";

export default function Prodotti() {
  const [filters, setFilters] = useState({
    search: "",
    categoryId: undefined as number | undefined,
    brandId: undefined as number | undefined,
    fuelType: undefined as string | undefined,
    isNew: undefined as boolean | undefined,
    isUsed: undefined as boolean | undefined,
  });

  // Fetch data
  const { data: products, isLoading } = trpc.products.list.useQuery(filters as any);
  const { data: categories } = trpc.categories.list.useQuery({} as any);
  const { data: brands } = trpc.brands.list.useQuery({} as any);

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value === "all" ? undefined : value,
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Catalogo Prodotti</h1>
          <p className="text-blue-100">Scopri la nostra ampia gamma di carrelli elevatori e macchine da lavoro</p>
        </div>
      </div>

      {/* Filters & Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    Filtri
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Search */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cerca Prodotto
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Nome prodotto..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange("search", e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Categoria
                    </label>
                    <Select
                      value={filters.categoryId?.toString() || "all"}
                      onValueChange={(value) =>
                        handleFilterChange("categoryId", value ? parseInt(value) : undefined)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tutte le categorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tutte le categorie</SelectItem>
                        {categories?.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id.toString()}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Brand Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Marca
                    </label>
                    <Select
                      value={filters.brandId?.toString() || "all"}
                      onValueChange={(value) =>
                        handleFilterChange("brandId", value ? parseInt(value) : undefined)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tutte le marche" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tutte le marche</SelectItem>
                        {brands?.map((brand) => (
                          <SelectItem key={brand.id} value={brand.id.toString()}>
                            {brand.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Fuel Type Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alimentazione
                    </label>
                    <Select
                      value={filters.fuelType || "all"}
                      onValueChange={(value) => handleFilterChange("fuelType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tutte le alimentazioni" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tutte le alimentazioni</SelectItem>
                        <SelectItem value="electric">Elettrico</SelectItem>
                        <SelectItem value="diesel">Diesel</SelectItem>
                        <SelectItem value="hybrid">Ibrido</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Condition Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Condizione
                    </label>
                    <Select
                      value={
                        filters.isNew === true ? "new" : filters.isUsed === true ? "used" : "all"
                      }
                      onValueChange={(value) => {
                        if (value === "new") {
                          handleFilterChange("isNew", true);
                          handleFilterChange("isUsed", undefined);
                        } else if (value === "used") {
                          handleFilterChange("isNew", undefined);
                          handleFilterChange("isUsed", true);
                        } else {
                          handleFilterChange("isNew", undefined);
                          handleFilterChange("isUsed", undefined);
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tutte le condizioni" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tutte le condizioni</SelectItem>
                        <SelectItem value="new">Nuovo</SelectItem>
                        <SelectItem value="used">Usato</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      setFilters({
                        search: "",
                        categoryId: undefined,
                        brandId: undefined,
                        fuelType: undefined,
                        isNew: undefined,
                        isUsed: undefined,
                      })
                    }
                  >
                    Ripristina Filtri
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {isLoading ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Caricamento prodotti...</p>
                </div>
              ) : products && products.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {products.map((product) => (
                    <Card key={product.id} className="hover:shadow-lg transition-shadow">
                      {product.image && (
                        <div className="w-full h-48 bg-gray-200 rounded-t-lg overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="text-lg">{product.name}</CardTitle>
                        <CardDescription>{product.description?.substring(0, 100)}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 mb-4">
                          {product.liftCapacity && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Portata:</span>
                              <span className="font-semibold">{product.liftCapacity} kg</span>
                            </div>
                          )}
                          {product.maxHeight && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Altezza:</span>
                              <span className="font-semibold">{product.maxHeight} cm</span>
                            </div>
                          )}
                          {product.fuelType && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Alimentazione:</span>
                              <span className="font-semibold capitalize">{product.fuelType}</span>
                            </div>
                          )}
                          {product.rentalPrice && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Noleggio:</span>
                              <span className="font-semibold">
                                €{(product.rentalPrice / 100).toFixed(2)}/giorno
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1">
                            Dettagli
                          </Button>
                          <Button className="flex-1 bg-blue-900 hover:bg-blue-800">
                            Richiedi Preventivo
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">Nessun prodotto trovato. Prova a modificare i filtri.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
