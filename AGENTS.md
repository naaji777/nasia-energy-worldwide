<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Website architecture
- Keep shared language state, navigation, and footer in `src/components/site.tsx`, mounted by the root layout, so every page stays consistently translated.
- Keep finite corporate copy in `src/lib/translations.ts`; all visitor-facing content uses the selected language, while official identifiers remain unchanged.
- Use dedicated file routes for corporate sections and reusable presentation sections for the homepage, so each section has its own SEO metadata.
- Fuel inquiries are validated by `inquiry-schema.ts` and stored server-side in `fuel_inquiries`; no public read policies, so private contact details never become public.
- Notify the project owner only after successful inquiry storage; notification failure must not erase or misreport a saved inquiry.
- Serve the original brand photographs as JPEG files from `public/images` through `/images/...` paths so static Cloudflare deployments need no external asset service; use an actual padded logo image for the favicon. Supplied station art is illustrative, not evidence of a specific site.
