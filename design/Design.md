# Todals visual system

The public, auth, and dashboard pages share a dark editorial archive aesthetic with wine-red and muted mauve accents. Shared design tokens live in [`globals.css`](../src/app/globals.css) in `:root`.

## Theme tokens

- `--bg`, `--bg-soft`, `--panel`, and `--panel-strong` control the page and surface colors.
- `--text`, `--text-soft`, and `--text-muted` set the text hierarchy.
- `--primary`, `--accent`, `--accent-rgb`, `--surface-rgb`, `--border-rgb`, and `--color-wine` provide interactive and decorative colors.
- `--font-display` uses UnifrakturMaguntia for primary headings, `--font-subheading` uses Inter for h2-h6, and `--font-body` and `--font-mono` are Space Grotesk and JetBrains Mono.
- `--shell-width`, `--shell-gutter`, and `--section-space` set the responsive content width and rhythm.
- `--radius-card` controls the shared card corner treatment.

Change these tokens first when adjusting the site's overall feel; component-specific rules should be reserved for intentional exceptions.

## Responsive layout

Primary headings across the public, auth, and dashboard routes use the display face; subheadings use Inter. Both render in lowercase. The public layout is fluid by default; at 900px, the dashboard/sidebar and practice cards stack, while at 680px the public hero and manifesto become single-column and navigation moves to a second row.