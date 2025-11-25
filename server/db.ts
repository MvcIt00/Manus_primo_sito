import { eq, desc, and, like, ilike } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  products,
  brands,
  productCategories,
  cities,
  bookings,
  courses,
  courseEnrollments,
  blogPosts,
  contacts,
  testimonials,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "phone", "company", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ PRODUCTS ============

export async function getProducts(filters?: {
  categoryId?: number;
  brandId?: number;
  fuelType?: string;
  isNew?: boolean;
  isUsed?: boolean;
  minCapacity?: number;
  maxCapacity?: number;
  search?: string;
}) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [];

  if (filters?.categoryId) {
    conditions.push(eq(products.categoryId, filters.categoryId));
  }
  if (filters?.brandId) {
    conditions.push(eq(products.brandId, filters.brandId));
  }
  if (filters?.fuelType) {
    conditions.push(eq(products.fuelType, filters.fuelType as any));
  }
  if (filters?.isNew !== undefined) {
    conditions.push(eq(products.isNew, filters.isNew));
  }
  if (filters?.isUsed !== undefined) {
    conditions.push(eq(products.isUsed, filters.isUsed));
  }
  if (filters?.search) {
    conditions.push(ilike(products.name, `%${filters.search}%`));
  }

  const query = db.select().from(products);
  if (conditions.length > 0) {
    return await query.where(and(...conditions)).limit(100);
  }
  return await query.limit(100);
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ BRANDS ============

export async function getBrands() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(brands);
}

export async function getBrandBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(brands)
    .where(eq(brands.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ CATEGORIES ============

export async function getProductCategories() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(productCategories);
}

// ============ CITIES ============

export async function getCities() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(cities);
}

export async function getCityBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(cities)
    .where(eq(cities.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ BOOKINGS ============

export async function createBooking(booking: typeof bookings.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(bookings).values(booking);
  return result;
}

export async function getBookingById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(bookings)
    .where(eq(bookings.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getUserBookings(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(bookings)
    .where(eq(bookings.userId, userId))
    .orderBy(desc(bookings.createdAt));
}

// ============ COURSES ============

export async function getCourses() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(courses);
}

export async function getCourseBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(courses)
    .where(eq(courses.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function enrollCourse(enrollment: typeof courseEnrollments.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(courseEnrollments).values(enrollment);
  return result;
}

// ============ BLOG ============

export async function getPublishedBlogPosts(limit = 10) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, true))
    .orderBy(desc(blogPosts.publishedAt))
    .limit(limit);
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ TESTIMONIALS ============

export async function getFeaturedTestimonials(limit = 6) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(testimonials)
    .where(eq(testimonials.featured, true))
    .limit(limit);
}

// ============ CONTACTS ============

export async function createContact(contact: typeof contacts.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(contacts).values(contact);
  return result;
}

export async function getContactById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(contacts)
    .where(eq(contacts.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}
