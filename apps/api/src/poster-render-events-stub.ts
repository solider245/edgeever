/**
 * Compatibility shim.
 *
 * This build predates the poster render events feature, but the deployed
 * Worker has already created the `PosterRenderEvents` Durable Object class.
 * Cloudflare rejects a deployment that stops exporting a class existing
 * Durable Objects depend on, so the class is kept as an inert placeholder.
 *
 * Nothing binds to it, so its `fetch` is never called.
 */
export class PosterRenderEvents {
  // Durable Object constructors receive (state, env); this shim keeps no state.
  constructor(_state: unknown, _env: unknown) {}

  async fetch(): Promise<Response> {
    return new Response("poster render events are not available in this build", { status: 501 });
  }
}
