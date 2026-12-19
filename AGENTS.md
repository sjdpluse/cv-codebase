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

## CV page

- All CV copy lives in `src/data/cv.ts`; tailor the CV for a job by editing only that file. Why: content edits must never touch layout.
- The CV is one fixed 1357x1920 canvas (A4 ratio) in `src/components/cv/CvSheet.tsx`, styled by the "CV sheet" block of `src/styles.css` in canvas pixels and scaled to A4 width. Why: keeps the print layout pixel-stable at any screen size.
- Keep the CV to a single A4 page: three experience columns, two bullets each, summary of about three lines. Why: longer copy overflows the fixed canvas.
- PDF and JPEG exports are rendered in the browser from the live CV canvas (`src/components/cv/cv-export.ts`), with an invisible text layer in the PDF. Why: exports always match the page and stay readable by applicant-tracking systems.
