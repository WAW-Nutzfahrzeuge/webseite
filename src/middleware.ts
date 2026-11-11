import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (_context, next) => {
    const response = await next();
    if (import.meta.env.VERCEL_ENV === "preview") {
        response.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return response;
});
