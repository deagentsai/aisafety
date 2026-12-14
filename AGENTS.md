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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Forum experience
- Shared navigation, footer and attendee helper live in the root shell; content pages own their metadata so direct links remain consistent.
- Homepage and programme page import the same schedule data to prevent conflicting event details.
- Agent workflow demonstrations use local deterministic scenarios, not model calls, to make illustrative results distinct from live AI answers.
- Keep the Africa AI Safety Forum experience on `/`, with its loading and poster-intro sequence in `src/components/forum/ForumExperience.tsx`, so visitors meet one cohesive event story immediately.
- Attendee helper answers only from `src/lib/forum-facts.ts` via AI Gateway (`openai/gpt-6-astra`, Responses); keep that file in sync with on-page event details so answers stay truthful.
- Helper enquiries are stored in `public.forum_enquiries`, inserted server-side only (no public policies) so visitors can never read submissions.
