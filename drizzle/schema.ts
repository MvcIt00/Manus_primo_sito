import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  boolean,
  decimal,
  index,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  company: text("company"),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Marchi (Brands)
 */
export const brands = mysqlTable("brands", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  logo: varchar("logo", { length: 255 }),
  website: varchar("website", { length: 255 }),
  isMainBrand: boolean("isMainBrand").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Brand = typeof brands.$inferSelect;
export type InsertBrand = typeof brands.$inferInsert;

/**
 * Categorie prodotti
 */
export const productCategories = mysqlTable("productCategories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ProductCategory = typeof productCategories.$inferSelect;
export type InsertProductCategory = typeof productCategories.$inferInsert;

/**
 * Prodotti (Carrelli, Piattaforme, Gru, etc)
 */
export const products = mysqlTable(
  "products",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    description: text("description"),
    categoryId: int("categoryId").notNull(),
    brandId: int("brandId").notNull(),
    
    // Specifiche tecniche
    liftCapacity: int("liftCapacity"), // kg
    maxHeight: int("maxHeight"), // cm
    fuelType: mysqlEnum("fuelType", ["electric", "diesel", "hybrid", "other"]),
    
    // Prezzi
    rentalPrice: int("rentalPrice"), // prezzo al giorno in centesimi
    salePrice: int("salePrice"), // prezzo di vendita in centesimi
    usedPrice: int("usedPrice"), // prezzo usato in centesimi
    
    // Stato
    isNew: boolean("isNew").default(true),
    isUsed: boolean("isUsed").default(false),
    isAvailable: boolean("isAvailable").default(true),
    
    // Media
    image: varchar("image", { length: 255 }),
    images: text("images"), // JSON array
    
    // Meta
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    categoryIdx: index("categoryIdx").on(table.categoryId),
    brandIdx: index("brandIdx").on(table.brandId),
    slugIdx: index("slugIdx").on(table.slug),
  })
);

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

/**
 * Città e aree servite
 */
export const cities = mysqlTable("cities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  province: varchar("province", { length: 100 }),
  region: varchar("region", { length: 100 }),
  isMainLocation: boolean("isMainLocation").default(false),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type City = typeof cities.$inferSelect;
export type InsertCity = typeof cities.$inferInsert;

/**
 * Categorie servizi (Noleggio, Vendita, Assistenza, Corsi)
 */
export const serviceCategories = mysqlTable("serviceCategories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type InsertServiceCategory = typeof serviceCategories.$inferInsert;

/**
 * Prenotazioni e richieste
 */
export const bookings = mysqlTable(
  "bookings",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId"),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 20 }).notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    company: text("company"),
    
    // Dettagli prenotazione
    serviceType: mysqlEnum("serviceType", ["rental", "sale", "maintenance", "course", "trial", "quote"]).notNull(),
    productId: int("productId"),
    cityId: int("cityId"),
    
    // Date
    startDate: timestamp("startDate"),
    endDate: timestamp("endDate"),
    
    // Stato
    status: mysqlEnum("status", ["pending", "confirmed", "completed", "cancelled"]).default("pending"),
    
    // Note
    message: text("message"),
    
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdx: index("userIdx").on(table.userId),
    productIdx: index("productIdx").on(table.productId),
    cityIdx: index("cityIdx").on(table.cityId),
    statusIdx: index("statusIdx").on(table.status),
  })
);

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;

/**
 * Corsi e iscrizioni
 */
export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description"),
  duration: int("duration"), // ore
  price: int("price"), // centesimi
  cityId: int("cityId"),
  startDate: timestamp("startDate"),
  endDate: timestamp("endDate"),
  maxParticipants: int("maxParticipants"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

/**
 * Iscrizioni ai corsi
 */
export const courseEnrollments = mysqlTable(
  "courseEnrollments",
  {
    id: int("id").autoincrement().primaryKey(),
    courseId: int("courseId").notNull(),
    userId: int("userId"),
    email: varchar("email", { length: 320 }).notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 20 }),
    company: text("company"),
    status: mysqlEnum("status", ["pending", "confirmed", "completed", "cancelled"]).default("pending"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    courseIdx: index("courseIdx").on(table.courseId),
    userIdx: index("userIdx").on(table.userId),
  })
);

export type CourseEnrollment = typeof courseEnrollments.$inferSelect;
export type InsertCourseEnrollment = typeof courseEnrollments.$inferInsert;

/**
 * Blog articoli
 */
export const blogPosts = mysqlTable(
  "blogPosts",
  {
    id: int("id").autoincrement().primaryKey(),
    title: varchar("title", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    content: text("content"),
    excerpt: text("excerpt"),
    author: varchar("author", { length: 100 }),
    category: varchar("category", { length: 100 }),
    tags: text("tags"), // JSON array
    image: varchar("image", { length: 255 }),
    published: boolean("published").default(false),
    publishedAt: timestamp("publishedAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    slugIdx: index("slugIdx").on(table.slug),
    publishedIdx: index("publishedIdx").on(table.published),
  })
);

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

/**
 * Testimonianze e case study
 */
export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  clientName: varchar("clientName", { length: 100 }).notNull(),
  company: text("company"),
  content: text("content").notNull(),
  rating: int("rating"), // 1-5
  image: varchar("image", { length: 255 }),
  videoUrl: varchar("videoUrl", { length: 255 }),
  featured: boolean("featured").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

/**
 * Lead forms e contatti
 */
export const contacts = mysqlTable(
  "contacts",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 20 }),
    company: text("company"),
    subject: varchar("subject", { length: 200 }),
    message: text("message"),
    formType: mysqlEnum("formType", ["contact", "quote", "trial", "course", "other"]).default("contact"),
    status: mysqlEnum("status", ["new", "read", "responded", "archived"]).default("new"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    statusIdx: index("statusIdx").on(table.status),
    emailIdx: index("emailIdx").on(table.email),
  })
);

export type Contact = typeof contacts.$inferSelect;
export type InsertContact = typeof contacts.$inferInsert;
