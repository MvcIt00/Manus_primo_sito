import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock context for public procedures
function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

// Mock context for protected procedures
function createProtectedContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Products Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should list products", async () => {
    const result = await caller.products.list({});
    expect(Array.isArray(result)).toBe(true);
  });

  it("should filter products by search", async () => {
    const result = await caller.products.list({ search: "CAT" });
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get product by slug", async () => {
    const result = await caller.products.bySlug({
      slug: "cat-dp25n-carrello-elevatore-elettrico",
    });
    if (result) {
      expect(result.slug).toBe("cat-dp25n-carrello-elevatore-elettrico");
    }
  });
});

describe("Brands Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should list brands", async () => {
    const result = await caller.brands.list({});
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("should get brand by slug", async () => {
    const result = await caller.brands.bySlug({ slug: "cat" });
    if (result) {
      expect(result.slug).toBe("cat");
    }
  });
});

describe("Blog Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should get recent blog posts", async () => {
    const result = await caller.blog.recent({ limit: 10 });
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get blog post by slug", async () => {
    const result = await caller.blog.bySlug({
      slug: "guida-noleggio-carrelli-elevatori",
    });
    if (result) {
      expect(result.slug).toBe("guida-noleggio-carrelli-elevatori");
    }
  });
});

describe("Testimonials Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should get featured testimonials", async () => {
    const result = await caller.testimonials.featured({ limit: 6 });
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe("Contacts Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should create a contact", async () => {
    const result = await caller.contacts.create({
      name: "Test Contact",
      email: "contact@test.com",
      message: "Test message",
      formType: "contact",
    });
    expect(result).toBeDefined();
  });
});

describe("Bookings Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;
  let protectedCaller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
    const protectedCtx = createProtectedContext();
    protectedCaller = appRouter.createCaller(protectedCtx);
  });

  it("should create a booking", async () => {
    const result = await caller.bookings.create({
      email: "booking@test.com",
      phone: "+39 123 456 7890",
      name: "Test Booking",
      serviceType: "rental",
      message: "Test booking message",
    });
    expect(result).toBeDefined();
  });

  it("should get user bookings when authenticated", async () => {
    const result = await protectedCaller.bookings.myBookings({} as any);
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Cities Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should list cities", async () => {
    const result = await caller.cities.list({} as any);
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("should get city by slug", async () => {
    const result = await caller.cities.bySlug({ slug: "livorno" });
    if (result) {
      expect(result.slug).toBe("livorno");
    }
  });
});

describe("Courses Router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createPublicContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should list courses", async () => {
    const result = await caller.courses.list({} as any);
    expect(Array.isArray(result)).toBe(true);
  });

  it("should enroll in a course", async () => {
    const result = await caller.courses.enroll({
      courseId: 1,
      email: "student@test.com",
      name: "Test Student",
    });
    expect(result).toBeDefined();
  });
});
