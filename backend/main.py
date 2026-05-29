from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import os
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.get("/")
def home():
    return {"message": "AI Dashboard Backend Running"}

@app.post("/upload")
async def upload_excel(file: UploadFile = File(...)):
    try:
        file_path = f"{UPLOAD_FOLDER}/{file.filename}"
        with open(file_path, "wb") as f:
            f.write(await file.read())

        if file.filename.endswith(".xls"):
            df = pd.read_excel(file_path, engine="xlrd")
        else:
            df = pd.read_excel(file_path, engine="openpyxl")

        df = df.replace({np.nan: ""})

        df["Created Time"] = pd.to_datetime(df["Created Time"], errors="coerce")
        df["Resolved Time"] = pd.to_datetime(df["Resolved Time"], errors="coerce")

        df["Resolution Hours"] = (
            df["Resolved Time"] - df["Created Time"]
        ).dt.total_seconds() / 3600

        average_mttr = round(df["Resolution Hours"].mean(), 2)

        top_categories = df["Category"].value_counts().head(5).to_dict()
        top_technicians = df["Technician"].value_counts().head(5).to_dict()
        sla_breached_tickets = int(df["Overdue Status"].sum())

        # ── HEATMAP: DAILY (day-of-week × Priority) ──────────────────
        heatmap_daily = (
            df.assign(day=df["Created Time"].dt.day_name())
            .groupby(["day", "Priority"])
            .size()
            .reset_index(name="count")
            .to_dict(orient="records")
        )

        # ── HEATMAP: WEEKLY (clean "5–11 Jan" labels) ───────────────
        valid = df["Created Time"].notna()
        df["week_start"] = df["Created Time"] - pd.to_timedelta(
            df["Created Time"].dt.weekday, unit="D"
        )
        df["week_end"] = df["week_start"] + pd.Timedelta(days=6)

        def fmt_week(row):
            s, e = row["week_start"], row["week_end"]
            if pd.isna(s): return None
            if s.month == e.month:
                return f"{s.day}\u2013{e.day} {e.strftime('%b')}"
            return f"{s.day} {s.strftime('%b')}\u2013{e.day} {e.strftime('%b')}"

        df["week"] = df.apply(fmt_week, axis=1)

        heatmap_weekly = (
            df.dropna(subset=["week"])
            .groupby(["week", "Priority"])
            .size()
            .reset_index(name="count")
            .to_dict(orient="records")
        )

        # ── HEATMAP: MONTHLY (Month name × Priority) ──────────────────
        heatmap_monthly = (
            df.assign(month=df["Created Time"].dt.strftime("%b %Y"))
            .groupby(["month", "Priority"])
            .size()
            .reset_index(name="count")
            .to_dict(orient="records")
        )

        # Month order for sorting
        month_order = (
            df["Created Time"].dt.to_period("M")
            .dropna()
            .sort_values()
            .unique()
        )
        month_labels = [p.strftime("%b %Y") for p in month_order]

        # Week labels sorted chronologically
        week_labels = (
            df.dropna(subset=["week","week_start"])
            .drop_duplicates("week")[["week","week_start"]]
            .sort_values("week_start")["week"]
            .tolist()
        )

        return {
            "filename": file.filename,
            "total_tickets": len(df),
            "average_mttr_hours": average_mttr,
            "top_categories": top_categories,
            "top_technicians": top_technicians,
            "sla_breached_tickets": sla_breached_tickets,
            "priority_data": df["Priority"].value_counts().to_dict(),
            "monthly_tickets": df.groupby(df["Created Time"].dt.strftime("%b")).size().to_dict(),
            "technician_sla": (
                df.groupby("Technician")["Overdue Status"]
                .mean().sort_values().head(5).mul(100).round(2).to_dict()
            ),
            # Heatmap by view type
            "heatmap_daily": heatmap_daily,
            "heatmap_weekly": heatmap_weekly,
            "heatmap_monthly": heatmap_monthly,
            "heatmap_month_labels": month_labels,
            "heatmap_week_labels": week_labels,
            # Legacy key kept for compatibility
            "heatmap_data": heatmap_daily,
        }

    except Exception as e:
        return {"error": str(e)}