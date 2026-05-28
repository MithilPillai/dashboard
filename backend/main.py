from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import os
import numpy as np

app = FastAPI()

# =========================
# CORS CONFIGURATION
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# UPLOAD FOLDER
# =========================

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# =========================
# HOME ROUTE
# =========================

@app.get("/")
def home():
    return {
        "message": "AI Dashboard Backend Running"
    }

# =========================
# EXCEL UPLOAD API
# =========================

@app.post("/upload")
async def upload_excel(file: UploadFile = File(...)):

    try:

        # Save uploaded file
        file_path = f"{UPLOAD_FOLDER}/{file.filename}"

        with open(file_path, "wb") as f:
            f.write(await file.read())

        # Read Excel
        if file.filename.endswith(".xls"):
            df = pd.read_excel(file_path, engine="xlrd")
        else:
            df = pd.read_excel(file_path, engine="openpyxl")

        # Replace NaN values
        df = df.replace({np.nan: ""})

        # =========================
        # DATE CONVERSION
        # =========================

        df["Created Time"] = pd.to_datetime(
            df["Created Time"],
            errors="coerce"
        )

        df["Resolved Time"] = pd.to_datetime(
            df["Resolved Time"],
            errors="coerce"
        )

        # =========================
        # MTTR CALCULATION
        # =========================

        df["Resolution Hours"] = (
            df["Resolved Time"] - df["Created Time"]
        ).dt.total_seconds() / 3600

        average_mttr = round(
            df["Resolution Hours"].mean(),
            2
        )

        # =========================
        # TOP CATEGORIES
        # =========================

        top_categories = (
            df["Category"]
            .value_counts()
            .head(5)
            .to_dict()
        )

        # =========================
        # TOP TECHNICIANS
        # =========================

        top_technicians = (
            df["Technician"]
            .value_counts()
            .head(5)
            .to_dict()
        )

        # =========================
        # SLA BREACHES
        # =========================

        sla_breached_tickets = int(
            df["Overdue Status"].sum()
        )

        # =========================
        # FINAL RESPONSE
        # =========================

        return {
    "filename": file.filename,

    "total_tickets": len(df),

    "average_mttr_hours": average_mttr,

    "top_categories": top_categories,

    "top_technicians": top_technicians,

    "sla_breached_tickets": sla_breached_tickets,

    # PRIORITY ANALYSIS
    "priority_data": (
        df["Priority"]
        .value_counts()
        .to_dict()
    ),

    # MONTHLY TRENDS
    "monthly_tickets": (
        df.groupby(
            df["Created Time"].dt.strftime("%b")
        )
        .size()
        .to_dict()
    ),

    # TECHNICIAN SLA
    "technician_sla": (
        df.groupby("Technician")["Overdue Status"]
        .mean()
        .sort_values()
        .head(5)
        .mul(100)
        .round(2)
        .to_dict()
    ),

    # HEATMAP DATA
    "heatmap_data": (
        df.groupby(
            [
                df["Created Time"].dt.day_name(),
                "Priority"
            ]
        )
        .size()
        .reset_index(name="count")
        .to_dict(orient="records")
    )
}

    except Exception as e:
        return {
            "error": str(e)
        }