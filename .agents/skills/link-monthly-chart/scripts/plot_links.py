#!/usr/bin/env python3
"""
plot_links.py — 查詢資料庫並繪製過去 12 個月的連結建立長條圖。

用法：
    python plot_links.py [--env <env_file>] [--output <output_path>]

選項：
    --env      .env 檔案路徑（預設會依序嘗試 .env.local、.env）
    --output   輸出 PNG 路徑（預設：links_monthly_chart.png）
"""

import argparse
import os
import sys
from datetime import datetime, timezone
from pathlib import Path


def load_env(env_path: str | None) -> str:
    """從 .env 檔案載入 DATABASE_URL。"""
    candidates = []
    if env_path:
        candidates.append(Path(env_path))
    else:
        # 依序嘗試常見的 env 檔案名稱
        cwd = Path.cwd()
        candidates = [
            cwd / ".env.local",
            cwd / ".env",
        ]

    loaded = False
    for path in candidates:
        if path.exists():
            try:
                from dotenv import load_dotenv
                load_dotenv(dotenv_path=path, override=True)
                print(f"[INFO] 已從 {path} 載入環境變數")
                loaded = True
                break
            except ImportError:
                # 手動解析 .env（不含變數展開）
                with open(path, encoding="utf-8") as f:
                    for line in f:
                        line = line.strip()
                        if not line or line.startswith("#"):
                            continue
                        if "=" in line:
                            key, _, value = line.partition("=")
                            key = key.strip()
                            value = value.strip().strip('"').strip("'")
                            os.environ.setdefault(key, value)
                print(f"[INFO] 已從 {path} 手動載入環境變數")
                loaded = True
                break

    if not loaded:
        print("[WARN] 找不到 .env 或 .env.local 檔案，將使用系統環境變數")

    db_url = os.environ.get("DATABASE_URL", "")
    if not db_url:
        print("[ERROR] 找不到 DATABASE_URL 環境變數。")
        print("       請確認 .env 或 .env.local 檔案中有 DATABASE_URL=<your-connection-string>")
        sys.exit(1)
    return db_url


def query_monthly_counts(db_url: str) -> list[tuple[datetime, int]]:
    """查詢過去 12 個月每個月的連結建立數量。"""
    try:
        import psycopg2
    except ImportError:
        print("[ERROR] 找不到 psycopg2。請執行：pip install psycopg2-binary")
        sys.exit(1)

    sql = """
        SELECT
            DATE_TRUNC('month', created_at AT TIME ZONE 'UTC') AS month,
            COUNT(*) AS count
        FROM links
        WHERE created_at >= NOW() - INTERVAL '12 months'
        GROUP BY month
        ORDER BY month;
    """

    conn = None
    try:
        conn = psycopg2.connect(db_url)
        with conn.cursor() as cur:
            cur.execute(sql)
            rows = cur.fetchall()
        return [(row[0], int(row[1])) for row in rows]
    except Exception as e:
        print(f"[ERROR] 資料庫查詢失敗：{e}")
        sys.exit(1)
    finally:
        if conn:
            conn.close()


def fill_missing_months(rows: list[tuple[datetime, int]]) -> list[tuple[datetime, int]]:
    """補齊過去 12 個月中沒有資料的月份（補 0）。"""
    from dateutil.relativedelta import relativedelta

    now = datetime.now(timezone.utc)
    # 產生過去 12 個月的月份列表（從最舊到最新）
    months = []
    for i in range(11, -1, -1):
        d = now - relativedelta(months=i)
        months.append(d.replace(day=1, hour=0, minute=0, second=0, microsecond=0, tzinfo=None))

    count_map = {row[0].replace(tzinfo=None): row[1] for row in rows}
    return [(m, count_map.get(m, 0)) for m in months]


def plot_chart(data: list[tuple[datetime, int]], output_path: str) -> None:
    """繪製長條圖並匯出為 PNG。"""
    try:
        import matplotlib
        matplotlib.use("Agg")  # 無頭模式，不需要顯示器
        import matplotlib.pyplot as plt
        import matplotlib.ticker as ticker
        import matplotlib.font_manager as fm
    except ImportError:
        print("[ERROR] 找不到 matplotlib。請執行：pip install matplotlib")
        sys.exit(1)

    # 嘗試設定支援中文的字型（Windows / macOS / Linux 優先順序）
    cjk_candidates = [
        "Microsoft JhengHei",  # 微軟正黑體（繁中，Windows）
        "Microsoft YaHei",     # 微軟雅黑（簡中，Windows）
        "PingFang TC",         # macOS 繁中
        "Noto Sans CJK TC",    # Linux / Google Noto
        "Noto Sans TC",
        "WenQuanYi Micro Hei", # Linux 常見
        "SimHei",              # 黑體（Windows 簡中）
    ]
    available_fonts = {f.name for f in fm.fontManager.ttflist}
    chosen_font = next((f for f in cjk_candidates if f in available_fonts), None)
    if chosen_font:
        matplotlib.rcParams["font.sans-serif"] = [chosen_font, "DejaVu Sans"]
    matplotlib.rcParams["axes.unicode_minus"] = False  # 避免負號亂碼

    labels = [d.strftime("%Y-%m") for d, _ in data]
    counts = [c for _, c in data]

    fig, ax = plt.subplots(figsize=(12, 6))
    bars = ax.bar(labels, counts, color="#4f8ef7", edgecolor="#3570d4", linewidth=0.8)

    # 在每個長條上方顯示數值
    for bar, count in zip(bars, counts):
        if count > 0:
            ax.text(
                bar.get_x() + bar.get_width() / 2,
                bar.get_height() + 0.2,
                str(count),
                ha="center",
                va="bottom",
                fontsize=9,
                color="#333333",
            )

    ax.set_title("過去 12 個月連結建立數量", fontsize=16, fontweight="bold", pad=16)
    ax.set_xlabel("月份", fontsize=12, labelpad=8)
    ax.set_ylabel("建立連結數", fontsize=12, labelpad=8)
    ax.yaxis.set_major_locator(ticker.MaxNLocator(integer=True))
    ax.set_ylim(bottom=0)
    plt.xticks(rotation=30, ha="right", fontsize=9)
    plt.tight_layout()

    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(out, dpi=150, bbox_inches="tight")
    plt.close(fig)
    print(f"[INFO] 圖表已儲存至：{out.resolve()}")


def main() -> None:
    parser = argparse.ArgumentParser(description="繪製過去 12 個月連結建立長條圖")
    parser.add_argument("--env", default=None, help=".env 檔案路徑（可選）")
    parser.add_argument(
        "--output",
        default="links_monthly_chart.png",
        help="輸出 PNG 路徑（預設：links_monthly_chart.png）",
    )
    args = parser.parse_args()

    db_url = load_env(args.env)
    print("[INFO] 正在查詢資料庫…")
    rows = query_monthly_counts(db_url)
    print(f"[INFO] 查詢到 {len(rows)} 個有資料的月份")
    data = fill_missing_months(rows)

    total = sum(c for _, c in data)
    print(f"[INFO] 過去 12 個月共建立 {total} 個連結")

    plot_chart(data, args.output)


if __name__ == "__main__":
    main()
