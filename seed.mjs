import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

async function seed() {
  const connection = await mysql.createConnection(DATABASE_URL);

  try {
    console.log("🌱 Inizio del seed del database...");

    // Insert Brands
    console.log("📦 Inserimento marchi...");
    const brands = [
      {
        name: "CAT",
        slug: "cat",
        description: "Leader mondiale nel settore dei carrelli elevatori",
        isMainBrand: true,
      },
      {
        name: "EP Equipment",
        slug: "ep-equipment",
        description: "Fornitore affidabile di attrezzature di movimentazione",
        isMainBrand: false,
      },
      {
        name: "Heli",
        slug: "heli",
        description: "Innovazione e qualità nei carrelli elevatori",
        isMainBrand: false,
      },
      {
        name: "Haulotte",
        slug: "haulotte",
        description: "Specializzati in piattaforme aeree e gru",
        isMainBrand: false,
      },
      {
        name: "RCM",
        slug: "rcm",
        description: "Macchine per la pulizia e la manutenzione",
        isMainBrand: false,
      },
    ];

    for (const brand of brands) {
      await connection.execute(
        "INSERT INTO brands (name, slug, description, isMainBrand) VALUES (?, ?, ?, ?)",
        [brand.name, brand.slug, brand.description, brand.isMainBrand]
      );
    }

    // Insert Product Categories
    console.log("📂 Inserimento categorie prodotti...");
    const categories = [
      {
        name: "Carrelli Elevatori Elettrici",
        slug: "carrelli-elevatori-elettrici",
        description: "Carrelli elevatori ad alimentazione elettrica",
      },
      {
        name: "Carrelli Elevatori Diesel",
        slug: "carrelli-elevatori-diesel",
        description: "Carrelli elevatori ad alimentazione diesel",
      },
      {
        name: "Transpallet Elettrici",
        slug: "transpallet-elettrici",
        description: "Transpallet con motore elettrico",
      },
      {
        name: "Carrelli Retrattili",
        slug: "carrelli-retrattili",
        description: "Carrelli retrattili per magazzini",
      },
      {
        name: "Piattaforme Aeree",
        slug: "piattaforme-aeree",
        description: "Piattaforme aeree per lavori in altezza",
      },
      {
        name: "Gru",
        slug: "gru",
        description: "Gru e attrezzature di sollevamento",
      },
      {
        name: "Macchine Pulizia",
        slug: "macchine-pulizia",
        description: "Macchine per la pulizia e la manutenzione",
      },
    ];

    for (const category of categories) {
      await connection.execute(
        "INSERT INTO productCategories (name, slug, description) VALUES (?, ?, ?)",
        [category.name, category.slug, category.description]
      );
    }

    // Insert Cities
    console.log("🏙️ Inserimento città...");
    const cities = [
      {
        name: "Livorno",
        slug: "livorno",
        province: "LI",
        region: "Toscana",
        isMainLocation: true,
      },
      {
        name: "Pisa",
        slug: "pisa",
        province: "PI",
        region: "Toscana",
        isMainLocation: true,
      },
      {
        name: "Lucca",
        slug: "lucca",
        province: "LU",
        region: "Toscana",
        isMainLocation: true,
      },
      {
        name: "Grosseto",
        slug: "grosseto",
        province: "GR",
        region: "Toscana",
        isMainLocation: true,
      },
      {
        name: "Massa-Carrara",
        slug: "massa-carrara",
        province: "MS",
        region: "Toscana",
        isMainLocation: true,
      },
    ];

    for (const city of cities) {
      await connection.execute(
        "INSERT INTO cities (name, slug, province, region, isMainLocation) VALUES (?, ?, ?, ?, ?)",
        [city.name, city.slug, city.province, city.region, city.isMainLocation]
      );
    }

    // Insert Products
    console.log("🚜 Inserimento prodotti...");
    const products = [
      {
        name: "CAT DP25N - Carrello Elevatore Elettrico",
        slug: "cat-dp25n-carrello-elevatore-elettrico",
        description: "Carrello elevatore elettrico 2500 kg, ideale per magazzini e industria",
        categoryId: 1,
        brandId: 1,
        liftCapacity: 2500,
        maxHeight: 3000,
        fuelType: "electric",
        rentalPrice: 5000,
        salePrice: 2500000,
        isNew: true,
        isUsed: false,
        isAvailable: true,
      },
      {
        name: "CAT DP35N - Carrello Elevatore Diesel",
        slug: "cat-dp35n-carrello-elevatore-diesel",
        description: "Carrello elevatore diesel 3500 kg, robusto e affidabile",
        categoryId: 2,
        brandId: 1,
        liftCapacity: 3500,
        maxHeight: 3500,
        fuelType: "diesel",
        rentalPrice: 6500,
        salePrice: 3200000,
        isNew: true,
        isUsed: false,
        isAvailable: true,
      },
      {
        name: "EP Equipment EPT20 - Transpallet Elettrico",
        slug: "ep-equipment-ept20-transpallet-elettrico",
        description: "Transpallet elettrico 2000 kg, compatto e maneggevole",
        categoryId: 3,
        brandId: 2,
        liftCapacity: 2000,
        maxHeight: 1500,
        fuelType: "electric",
        rentalPrice: 2000,
        salePrice: 800000,
        isNew: true,
        isUsed: false,
        isAvailable: true,
      },
      {
        name: "Heli CPCD25 - Carrello Retrattile",
        slug: "heli-cpcd25-carrello-retrattile",
        description: "Carrello retrattile 2500 kg per magazzini stretti",
        categoryId: 4,
        brandId: 3,
        liftCapacity: 2500,
        maxHeight: 4000,
        fuelType: "electric",
        rentalPrice: 4500,
        salePrice: 2200000,
        isNew: true,
        isUsed: false,
        isAvailable: true,
      },
      {
        name: "Haulotte Compact 10 - Piattaforma Aerea",
        slug: "haulotte-compact-10-piattaforma-aerea",
        description: "Piattaforma aerea compatta 10 metri, ideale per lavori in altezza",
        categoryId: 5,
        brandId: 4,
        liftCapacity: 500,
        maxHeight: 1000,
        fuelType: "electric",
        rentalPrice: 8000,
        salePrice: 4500000,
        isNew: true,
        isUsed: false,
        isAvailable: true,
      },
      {
        name: "CAT DP25N Usato - Carrello Elevatore Elettrico",
        slug: "cat-dp25n-usato-carrello-elevatore-elettrico",
        description: "Carrello elevatore elettrico usato, garantito 2 settimane",
        categoryId: 1,
        brandId: 1,
        liftCapacity: 2500,
        maxHeight: 3000,
        fuelType: "electric",
        rentalPrice: 3500,
        salePrice: 1500000,
        usedPrice: 1200000,
        isNew: false,
        isUsed: true,
        isAvailable: true,
      },
    ];

    for (const product of products) {
      await connection.execute(
        `INSERT INTO products (name, slug, description, categoryId, brandId, liftCapacity, maxHeight, fuelType, rentalPrice, salePrice, usedPrice, isNew, isUsed, isAvailable) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.name,
          product.slug,
          product.description,
          product.categoryId,
          product.brandId,
          product.liftCapacity,
          product.maxHeight,
          product.fuelType,
          product.rentalPrice,
          product.salePrice,
          product.usedPrice || null,
          product.isNew,
          product.isUsed,
          product.isAvailable,
        ]
      );
    }

    // Insert Blog Posts
    console.log("📝 Inserimento articoli blog...");
    const blogPosts = [
      {
        title: "Guida Completa al Noleggio di Carrelli Elevatori",
        slug: "guida-noleggio-carrelli-elevatori",
        content:
          "Scopri come scegliere il carrello elevatore giusto per le tue esigenze di noleggio. Analizzamo i diversi tipi, le specifiche tecniche e i vantaggi del noleggio rispetto all'acquisto.",
        excerpt:
          "Una guida completa per scegliere il carrello elevatore perfetto per il tuo business",
        author: "Team Carrelli Elevatori",
        category: "Guide",
        published: true,
        publishedAt: new Date(),
      },
      {
        title: "Manutenzione e Assistenza: Come Prolungare la Vita del Tuo Carrello",
        slug: "manutenzione-assistenza-carrello",
        content:
          "La manutenzione regolare è fondamentale per garantire la sicurezza e la longevità del tuo carrello elevatore. Scopri i nostri servizi di assistenza 24/7.",
        excerpt:
          "Consigli pratici per mantenere il tuo carrello elevatore in perfette condizioni",
        author: "Team Carrelli Elevatori",
        category: "Manutenzione",
        published: true,
        publishedAt: new Date(),
      },
      {
        title: "Normative di Sicurezza per Carrellisti: Cosa Devi Sapere",
        slug: "normative-sicurezza-carrellisti",
        content:
          "Le normative sulla sicurezza per i carrellisti sono in continua evoluzione. Leggi la nostra guida completa sulle regole attuali e come conformarsi.",
        excerpt:
          "Scopri le normative di sicurezza più importanti per chi lavora con i carrelli elevatori",
        author: "Team Carrelli Elevatori",
        category: "Normative",
        published: true,
        publishedAt: new Date(),
      },
    ];

    for (const post of blogPosts) {
      await connection.execute(
        `INSERT INTO blogPosts (title, slug, content, excerpt, author, category, published, publishedAt) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          post.title,
          post.slug,
          post.content,
          post.excerpt,
          post.author,
          post.category,
          post.published,
          post.publishedAt,
        ]
      );
    }

    // Insert Testimonials
    console.log("⭐ Inserimento testimonianze...");
    const testimonials = [
      {
        clientName: "Marco Rossi",
        company: "Logistica Toscana S.r.l.",
        content:
          "Abbiamo noleggiato carrelli elevatori da Carrelli Elevatori per 2 anni. Servizio impeccabile, assistenza rapida e prezzi competitivi. Consigliato!",
        rating: 5,
        featured: true,
      },
      {
        clientName: "Anna Bianchi",
        company: "Magazzini Livorno",
        content:
          "Professionalità e competenza. Il team di Carrelli Elevatori ha risolto tutti i nostri problemi di movimentazione. Grazie!",
        rating: 5,
        featured: true,
      },
      {
        clientName: "Giovanni Verdi",
        company: "Industria Metalmeccanica",
        content:
          "Abbiamo acquistato un carrello elevatore CAT. Qualità eccellente e supporto tecnico sempre disponibile. Ottima scelta!",
        rating: 5,
        featured: true,
      },
      {
        clientName: "Francesca Neri",
        company: "Distribuzione Alimentare",
        content:
          "Il servizio di assistenza 24/7 è stato decisivo per noi. Quando abbiamo avuto un problema, sono arrivati subito.",
        rating: 5,
        featured: true,
      },
      {
        clientName: "Roberto Ferrari",
        company: "Costruzioni Edili",
        content:
          "Noleggio flessibile e affidabile. Abbiamo potuto provare diversi modelli prima di decidere quale acquistare.",
        rating: 4,
        featured: true,
      },
      {
        clientName: "Lucia Moretti",
        company: "Commercio Ingrosso",
        content:
          "Prezzi trasparenti, nessun costo nascosto. Esattamente quello che ci serviva per il nostro magazzino.",
        rating: 5,
        featured: true,
      },
    ];

    for (const testimonial of testimonials) {
      await connection.execute(
        `INSERT INTO testimonials (clientName, company, content, rating, featured) 
         VALUES (?, ?, ?, ?, ?)`,
        [
          testimonial.clientName,
          testimonial.company,
          testimonial.content,
          testimonial.rating,
          testimonial.featured,
        ]
      );
    }

    // Insert Courses
    console.log("📚 Inserimento corsi...");
    const courses = [
      {
        name: "Corso Carrellista Base",
        slug: "corso-carrellista-base",
        description: "Corso di formazione base per operatori di carrelli elevatori",
        duration: 8,
        price: 25000,
        cityId: 1,
        maxParticipants: 15,
      },
      {
        name: "Corso Carrellista Avanzato",
        slug: "corso-carrellista-avanzato",
        description: "Corso avanzato con esercitazioni pratiche e certificazione",
        duration: 16,
        price: 45000,
        cityId: 1,
        maxParticipants: 12,
      },
      {
        name: "Corso Manutenzione Carrelli",
        slug: "corso-manutenzione-carrelli",
        description: "Corso specializzato in manutenzione e riparazione",
        duration: 20,
        price: 60000,
        cityId: 1,
        maxParticipants: 10,
      },
    ];

    for (const course of courses) {
      await connection.execute(
        `INSERT INTO courses (name, slug, description, duration, price, cityId, maxParticipants) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          course.name,
          course.slug,
          course.description,
          course.duration,
          course.price,
          course.cityId,
          course.maxParticipants,
        ]
      );
    }

    console.log("✅ Seed completato con successo!");
  } catch (error) {
    console.error("❌ Errore durante il seed:", error);
    throw error;
  } finally {
    await connection.end();
  }
}

seed().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
