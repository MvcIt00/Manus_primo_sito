import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getProducts,
  getProductBySlug,
  getProductById,
  getBrands,
  getBrandBySlug,
  getProductCategories,
  getCities,
  getCityBySlug,
  createBooking,
  getBookingById,
  getUserBookings,
  getCourses,
  getCourseBySlug,
  enrollCourse,
  getPublishedBlogPosts,
  getBlogPostBySlug,
  getFeaturedTestimonials,
  createContact,
  getContactById,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ PRODUCTS ============
  products: router({
    list: publicProcedure
      .input(
        z.object({
          categoryId: z.number().optional(),
          brandId: z.number().optional(),
          fuelType: z.string().optional(),
          isNew: z.boolean().optional(),
          isUsed: z.boolean().optional(),
          search: z.string().optional(),
        })
      )
      .query(({ input }) =>
        getProducts({
          categoryId: input.categoryId,
          brandId: input.brandId,
          fuelType: input.fuelType,
          isNew: input.isNew,
          isUsed: input.isUsed,
          search: input.search,
        })
      ),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getProductBySlug(input.slug)),

    byId: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getProductById(input.id)),
  }),

  // ============ BRANDS ============
  brands: router({
    list: publicProcedure.query(() => getBrands()),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getBrandBySlug(input.slug)),
  }),

  // ============ CATEGORIES ============
  categories: router({
    list: publicProcedure.query(() => getProductCategories()),
  }),

  // ============ CITIES ============
  cities: router({
    list: publicProcedure.query(() => getCities()),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getCityBySlug(input.slug)),
  }),

  // ============ BOOKINGS ============
  bookings: router({
    create: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          phone: z.string(),
          name: z.string(),
          company: z.string().optional(),
          serviceType: z.enum(["rental", "sale", "maintenance", "course", "trial", "quote"]),
          productId: z.number().optional(),
          cityId: z.number().optional(),
          startDate: z.date().optional(),
          endDate: z.date().optional(),
          message: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        return await createBooking({
          ...input,
          userId: ctx.user?.id,
          status: "pending",
        });
      }),

    byId: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getBookingById(input.id)),

    myBookings: protectedProcedure.query(({ ctx }) =>
      getUserBookings(ctx.user.id)
    ),
  }),

  // ============ COURSES ============
  courses: router({
    list: publicProcedure.query(() => getCourses()),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getCourseBySlug(input.slug)),

    enroll: publicProcedure
      .input(
        z.object({
          courseId: z.number(),
          email: z.string().email(),
          name: z.string(),
          phone: z.string().optional(),
          company: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        return await enrollCourse({
          ...input,
          userId: ctx.user?.id,
          status: "pending",
        });
      }),
  }),

  // ============ BLOG ============
  blog: router({
    recent: publicProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(({ input }) => getPublishedBlogPosts(input.limit)),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getBlogPostBySlug(input.slug)),
  }),

  // ============ TESTIMONIALS ============
  testimonials: router({
    featured: publicProcedure
      .input(z.object({ limit: z.number().default(6) }))
      .query(({ input }) => getFeaturedTestimonials(input.limit)),
  }),

  // ============ CONTACTS ============
  contacts: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string(),
          email: z.string().email(),
          phone: z.string().optional(),
          company: z.string().optional(),
          subject: z.string().optional(),
          message: z.string(),
          formType: z.enum(["contact", "quote", "trial", "course", "other"]).default("contact"),
        })
      )
      .mutation(async ({ input }) => {
        return await createContact({
          ...input,
          status: "new",
        });
      }),

    byId: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getContactById(input.id)),
  }),
});

export type AppRouter = typeof appRouter;
