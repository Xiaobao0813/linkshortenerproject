---
name: link-monthly-chart
description: >
  Generate a bar chart PNG showing the number of links created per month over
  the past 12 months, reading DATABASE_URL from a .env file and querying the
  PostgreSQL `links` table. Use this skill whenever the user wants to visualize
  link creation trends, see monthly link stats, generate a database analytics
  chart, or asks anything like "show me how many links were created each month",
  "plot link statistics", "export a chart of link growth", or "create a PNG
  graph of link data". Even if the user says "chart", "graph", "monthly stats",
  or "analytics" in the context of links, invoke this skill.
---

# Link Monthly Chart Skill

This skill queries the project's PostgreSQL database and generates a bar chart
(PNG) showing how many links were created each month over the past 12 months.

## What you'll do

1. Confirm where the `.env` / `.env.local` file is (usually the project root).
2. Install any missing Python dependencies.
3. Run the bundled Python script to query the database and produce the chart.
4. Tell the user where the PNG was saved.

---

## Step 1 — Locate the .env file

The script will try `.env.local` then `.env` in the **current working
directory** automatically. If the user's project root is somewhere else, pass
`--env <path>` explicitly.

Common locations:
- Next.js projects: `.env.local` in the project root (e.g. `DATABASE_URL=...`)
- Generic projects: `.env` in the project root

> If `DATABASE_URL` is not set, the script will exit with a clear error message.

---

## Step 2 — Install Python dependencies

The script needs three packages. Install them if they're missing:

```bash
pip install psycopg2-binary python-dotenv matplotlib python-dateutil
```

- **psycopg2-binary** — connects to PostgreSQL
- **python-dotenv** — loads `.env` files
- **matplotlib** — draws the bar chart
- **python-dateutil** — fills in months with zero links

If `pip` installs fail (e.g. corporate proxy), try `pip install --user ...`.

---

## Step 3 — Run the script

The script lives at `scripts/plot_links.py` relative to **this skill directory**.
Run it from the project root (so `.env.local` / `.env` are found automatically):

```bash
python "<skill-dir>/scripts/plot_links.py" [--env <path>] [--output <output.png>]
```

### Arguments

| Argument | Default | Description |
|---|---|---|
| `--env` | auto-detect | Path to `.env` or `.env.local` |
| `--output` | `links_monthly_chart.png` | Where to save the PNG |

### Examples

```bash
# Basic usage — reads .env.local/.env from cwd, saves links_monthly_chart.png
python .agents/skills/link-monthly-chart/scripts/plot_links.py

# Custom output path
python .agents/skills/link-monthly-chart/scripts/plot_links.py \
  --output reports/monthly_links.png

# Explicit .env path
python .agents/skills/link-monthly-chart/scripts/plot_links.py \
  --env /path/to/project/.env.local
```

---

## Step 4 — Report back to the user

After a successful run, tell the user:
- The absolute path to the PNG file
- The total number of links found in the past 12 months
- Any months that had zero links (so they know the chart is complete)

If the run fails, share the error message and help them fix it (missing env
var, wrong DB URL format, network issue, etc.).

---

## Database schema reference

The script queries the `links` table:

```sql
SELECT
    DATE_TRUNC('month', created_at AT TIME ZONE 'UTC') AS month,
    COUNT(*) AS count
FROM links
WHERE created_at >= NOW() - INTERVAL '12 months'
GROUP BY month
ORDER BY month;
```

Months with no links are filled with `0` in the chart so the X-axis is always
complete (12 bars).

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `DATABASE_URL not found` | Check that `.env.local` or `.env` exists and contains `DATABASE_URL=...` |
| `psycopg2.OperationalError` | Verify the connection string format: `postgresql://user:pass@host/db?sslmode=require` |
| SSL errors with Neon | Add `?sslmode=require` to the end of the URL if not already present |
| `No module named matplotlib` | Run `pip install matplotlib` |
| Chart not rendering (headless) | The script uses `matplotlib.use("Agg")` — no display needed |
