#!/usr/bin/env python3
"""Build city school catalogs from official NCES CCD, IPEDS, and College Scorecard files."""
from __future__ import annotations

import csv
import json
import re
from collections import defaultdict
from pathlib import Path

SRC = Path("/tmp/edu-src")
OUT = Path("/Users/lam/Documents/dev/journey/hello-america/src/city-schools.js")

STATES = {"TX", "NC", "SC", "GA", "CA", "TN", "FL", "VA", "AZ"}

CITY_MATCH = {
    "TX:Houston": {"cities": ["HOUSTON"], "servingCities": ["PASADENA", "THE WOODLANDS"], "scope": "Houston city; Lone Star College and San Jacinto College serve the Houston area from nearby cities"},
    "TX:Dallas–Fort Worth": {"cities": ["DALLAS", "FORT WORTH", "ARLINGTON"], "scope": "Dallas, Fort Worth, and Arlington"},
    "TX:Austin": {"cities": ["AUSTIN"], "scope": "Austin city"},
    "TX:San Antonio": {"cities": ["SAN ANTONIO"], "scope": "San Antonio city"},
    "NC:Charlotte": {"cities": ["CHARLOTTE"], "scope": "Charlotte city"},
    "NC:Greensboro–High Point": {"cities": ["GREENSBORO", "HIGH POINT"], "servingCities": ["JAMESTOWN"], "scope": "Greensboro and High Point; Guilford Technical Community College is in Jamestown"},
    "NC:Raleigh–Durham": {"cities": ["RALEIGH", "DURHAM", "CARY"], "scope": "Raleigh, Durham, and Cary"},
    "NC:Winston-Salem": {"cities": ["WINSTON-SALEM", "WINSTON SALEM"], "scope": "Winston-Salem city"},
    "SC:Greenville–Spartanburg": {"cities": ["GREENVILLE", "SPARTANBURG"], "scope": "Greenville and Spartanburg"},
    "SC:Rock Hill": {"cities": ["ROCK HILL"], "scope": "Rock Hill city"},
    "SC:Columbia": {"cities": ["COLUMBIA"], "servingCities": ["WEST COLUMBIA"], "scope": "Columbia city; Midlands Technical College is in West Columbia"},
    "SC:Charleston": {"cities": ["CHARLESTON"], "scope": "Charleston city"},
    "GA:Atlanta–Gwinnett County": {
        "cities": ["LAWRENCEVILLE", "DULUTH", "NORCROSS", "SUWANEE", "SNELLVILLE", "LILBURN", "BUFORD", "SUGAR HILL", "PEACHTREE CORNERS", "DACULA", "LOGANVILLE", "GRAYSON", "BERKELEY LAKE"],
        "leaContains": "GWINNETT",
        "county": "GWINNETT COUNTY",
        "scope": "Gwinnett County",
    },
    "GA:Gainesville": {"cities": ["GAINESVILLE"], "scope": "Gainesville city"},
    "GA:Savannah": {"cities": ["SAVANNAH"], "scope": "Savannah city"},
    "GA:Duluth": {"cities": ["DULUTH"], "servingCities": ["LAWRENCEVILLE"], "scope": "Duluth city; Gwinnett Technical College in Lawrenceville serves Duluth"},
    "GA:Norcross": {"cities": ["NORCROSS"], "servingCities": ["LAWRENCEVILLE"], "scope": "Norcross city; Gwinnett Technical College in Lawrenceville serves Norcross"},
    "FL:Tampa": {"cities": ["TAMPA"], "scope": "Tampa city"},
    "FL:Orlando": {"cities": ["ORLANDO"], "scope": "Orlando city"},
    "VA:Falls Church": {"cities": ["FALLS CHURCH", "FALLS CHURCH CITY"], "servingCities": ["ANNANDALE", "FAIRFAX", "ALEXANDRIA"], "scope": "Falls Church city; Northern Virginia Community College campuses nearby serve the city"},
    "VA:Annandale": {"cities": ["ANNANDALE"], "servingCities": ["FAIRFAX", "SPRINGFIELD", "ALEXANDRIA"], "scope": "Annandale CDP; nearby Fairfax County colleges serve the area"},
    "CA:Westminster–Garden Grove": {"cities": ["WESTMINSTER", "GARDEN GROVE"], "servingCities": ["HUNTINGTON BEACH", "FOUNTAIN VALLEY", "COSTA MESA"], "scope": "Westminster and Garden Grove; public Coast Colleges campuses are in Huntington Beach, Fountain Valley, and Costa Mesa"},
    "CA:San Jose": {"cities": ["SAN JOSE"], "scope": "San Jose city"},
    "CA:Sacramento": {"cities": ["SACRAMENTO"], "scope": "Sacramento city"},
    "CA:Fresno": {"cities": ["FRESNO"], "scope": "Fresno city"},
    "TN:Nashville": {"cities": ["NASHVILLE", "NASHVILLE-DAVIDSON"], "scope": "Nashville-Davidson"},
    "TN:Chattanooga": {"cities": ["CHATTANOOGA"], "scope": "Chattanooga city"},
    "TN:Memphis": {"cities": ["MEMPHIS"], "scope": "Memphis city"},
    "AZ:Phoenix": {"cities": ["PHOENIX"], "scope": "Phoenix city"},
    "AZ:Chandler": {"cities": ["CHANDLER"], "servingCities": ["MESA", "TEMPE"], "scope": "Chandler city; Maricopa Community Colleges nearby serve Chandler"},
}

OPEN = {"Open", "New", "Reopened"}
HS_TYPES = {"Regular School", "Alternative School", "Special Education School"}
CONTROL = {"1": "Công lập", "2": "Tư thục phi lợi nhuận", "3": "Tư thục vì lợi nhuận"}


def clean(value: str | None) -> str:
    text = (value or "").strip()
    if text in {"", "†", "-", "–", "M", "N", "NA", "NULL", "-1", "-2", "-3", "PrivacySuppressed"}:
        return ""
    return text


def url(value: str | None) -> str:
    text = clean(value)
    if not text:
        return ""
    if text.startswith("//"):
        return "https:" + text
    if not re.match(r"^https?://", text, re.I):
        return "https://" + text.lstrip("/")
    return text


def num(value: str | None):
    text = clean(value).replace(",", "")
    if not text:
        return None
    try:
        number = float(text)
    except ValueError:
        return None
    if number < 0:
        return None
    return int(number) if number.is_integer() else round(number, 4)


def city_keys(state: str, city: str, *, lea_name: str = "", county: str = "", control: str = "", include_serving: bool = False) -> list[tuple[str, bool]]:
    needle = city.strip().upper()
    lea = (lea_name or "").upper()
    county_name = (county or "").upper()
    hits: list[tuple[str, bool]] = []
    seen: set[str] = set()
    for key, spec in CITY_MATCH.items():
        st, _name = key.split(":", 1)
        if st != state:
            continue
        local = needle in spec["cities"]
        serving = include_serving and (not local) and needle in spec.get("servingCities", []) and control == "1"
        county_hit = bool(spec.get("county") and county_name == spec["county"])
        lea_hit = bool(spec.get("leaContains") and spec["leaContains"] in lea)
        if local or serving or county_hit or lea_hit:
            if key not in seen:
                hits.append((key, serving and not local))
                seen.add(key)
    return hits


def load_lea():
    lea = {}
    with open(SRC / "ccd_lea_029_2425_w_1a_073025.csv", newline="", encoding="utf-8", errors="replace") as handle:
        for row in csv.DictReader(handle):
            if row["SY_STATUS_TEXT"] not in OPEN:
                continue
            lea[row["LEAID"]] = {
                "name": clean(row["LEA_NAME"]),
                "website": url(row["WEBSITE"]),
                "phone": clean(row["PHONE"]),
            }
    return lea


def load_lunch():
    lunch = defaultdict(dict)
    with open(SRC / "ccd_sch_033_2425_l_1a_073025.csv", newline="", encoding="utf-8", errors="replace") as handle:
        for row in csv.DictReader(handle):
            if row["DATA_GROUP"] != "Free and Reduced-price Lunch Table":
                continue
            count = num(row["STUDENT_COUNT"])
            if count is None:
                continue
            program = row["LUNCH_PROGRAM"]
            if program == "Free lunch qualified":
                lunch[row["NCESSCH"]]["free"] = count
            elif program == "Reduced-price lunch qualified":
                lunch[row["NCESSCH"]]["reduced"] = count
    return lunch


def load_high_schools(lea, lunch):
    buckets = {key: {"high": [], "vocational": []} for key in CITY_MATCH}
    with open(SRC / "ccd_sch_029_2425_w_1a_073025.csv", newline="", encoding="utf-8", errors="replace") as handle:
        for row in csv.DictReader(handle):
            if row["ST"] not in STATES:
                continue
            if row["SY_STATUS_TEXT"] not in OPEN:
                continue
            if row["G_12_OFFERED"] != "Yes":
                continue
            matches = city_keys(row["ST"], row["LCITY"], lea_name=row["LEA_NAME"])
            if not matches:
                continue
            district = lea.get(row["LEAID"], {})
            meal = lunch.get(row["NCESSCH"], {})
            record = {
                "id": row["NCESSCH"],
                "name": clean(row["SCH_NAME"]),
                "city": clean(row["LCITY"]).title(),
                "district": clean(row["LEA_NAME"]),
                "website": url(row["WEBSITE"]) or district.get("website", ""),
                "districtWebsite": district.get("website", ""),
                "phone": clean(row["PHONE"]) or district.get("phone", ""),
                "address": ", ".join(x for x in [clean(row["LSTREET1"]), clean(row["LCITY"]).title(), row["ST"], clean(row["LZIP"])] if x),
                "type": clean(row["SCH_TYPE_TEXT"]),
                "charter": row["CHARTER_TEXT"] == "Yes",
                "grades": f"{clean(row['GSLO'])}–{clean(row['GSHI'])}".strip("–"),
                "freeLunch": meal.get("free"),
                "reducedLunch": meal.get("reduced"),
            }
            for key, _serving in matches:
                item = dict(record)
                if row["SCH_TYPE_TEXT"] == "Career and Technical School":
                    buckets[key]["vocational"].append(item)
                elif row["SCH_TYPE_TEXT"] in HS_TYPES:
                    buckets[key]["high"].append(item)
    for key in buckets:
        for level in ("high", "vocational"):
            buckets[key][level].sort(key=lambda item: (item["district"], item["name"]))
    return buckets


def load_ipeds():
    ic = {}
    with open(SRC / "IC2024.csv", newline="", encoding="utf-8-sig", errors="replace") as handle:
        for row in csv.DictReader(handle):
            ic[row["UNITID"]] = {
                "employment": row.get("STUSRV3") == "1",
                "counseling": row.get("STUSRV2") == "1",
                "placement": row.get("STUSRV4") == "1",
            }
    sfa = {}
    with open(SRC / "sfa2324.csv", newline="", encoding="utf-8", errors="replace") as handle:
        for row in csv.DictReader(handle):
            sfa[row["UNITID"]] = {
                "anyAidPct": num(row.get("ANYAIDP")),
                "pellPct": num(row.get("PGRNT_P")),
                "stateGrantPct": num(row.get("SGRNT_P")),
                "instGrantPct": num(row.get("IGRNT_P")),
            }
    scorecard = {}
    with open(SRC / "Most-Recent-Cohorts-Institution.csv", newline="", encoding="utf-8", errors="replace") as handle:
        for row in csv.DictReader(handle):
            if row["STABBR"] not in STATES:
                continue
            scorecard[row["UNITID"]] = {
                "tuitionIn": num(row.get("TUITIONFEE_IN")),
                "tuitionOut": num(row.get("TUITIONFEE_OUT")),
                "cost": num(row.get("COSTT4_A") or row.get("COSTT4_P")),
                "netPrice": num(row.get("NPT4_PUB") or row.get("NPT4_PRIV") or row.get("NPT4_PROG")),
                "pellShare": num(row.get("PCTPELL")),
                "ugds": num(row.get("UGDS")),
                "scorecardUrl": url(row.get("NPCURL")),
                "instUrl": url(row.get("INSTURL")),
            }
    colleges = {key: {"community": [], "university": [], "vocational": []} for key in CITY_MATCH}
    with open(SRC / "HD2024.csv", newline="", encoding="utf-8-sig", errors="replace") as handle:
        for row in csv.DictReader(handle):
            if row["STABBR"] not in STATES:
                continue
            if row["CYACTIVE"] != "1" or row["PSET4FLG"] != "1":
                continue
            if row["ICLEVEL"] not in {"1", "2", "3"}:
                continue
            if row["UGOFFER"] != "1" and row["ICLEVEL"] != "3":
                continue
            matches = city_keys(row["STABBR"], row["CITY"], county=clean(row.get("COUNTYNM")), control=row["CONTROL"], include_serving=True)
            if not matches:
                continue
            extra = scorecard.get(row["UNITID"], {})
            aid = sfa.get(row["UNITID"], {})
            services = ic.get(row["UNITID"], {})
            record = {
                "id": row["UNITID"],
                "name": clean(row["INSTNM"]),
                "city": clean(row["CITY"]),
                "website": url(row["WEBADDR"]) or extra.get("instUrl", ""),
                "aidUrl": url(row["FAIDURL"]),
                "applyUrl": url(row["APPLURL"]),
                "netPriceUrl": url(row["NPRICURL"]) or extra.get("scorecardUrl", ""),
                "control": CONTROL.get(row["CONTROL"], ""),
                "tuitionIn": extra.get("tuitionIn"),
                "tuitionOut": extra.get("tuitionOut"),
                "cost": extra.get("cost"),
                "netPrice": extra.get("netPrice"),
                "ugds": extra.get("ugds"),
                "anyAidPct": aid.get("anyAidPct"),
                "pellPct": aid.get("pellPct"),
                "stateGrantPct": aid.get("stateGrantPct"),
                "instGrantPct": aid.get("instGrantPct"),
                "employment": bool(services.get("employment")),
                "counseling": bool(services.get("counseling")),
                "placement": bool(services.get("placement")),
                "serving": False,
                "navigator": f"https://nces.ed.gov/collegenavigator/?id={row['UNITID']}",
                "scorecard": f"https://collegescorecard.ed.gov/school/?{row['UNITID']}",
            }
            name_upper = record["name"].upper()
            keep_district = name_upper in {"AUSTIN COMMUNITY COLLEGE DISTRICT", "TARRANT COUNTY COLLEGE DISTRICT"}
            office = any(token in name_upper for token in ["DISTRICT OFFICE", "SYSTEM OFFICE", "SYSTEM ADMINISTRATION", "CENTRAL OFFICE", "MEDICAL CENTER", "HEALTH SCIENCE", "CANCER CENTER", "BOARD OF REGENTS"]) or ("DISTRICT" in name_upper and not keep_district)
            tcat = "COLLEGE OF APPLIED TECHNOLOGY" in name_upper
            community_name = any(token in name_upper for token in ["COMMUNITY COLLEGE", "TECHNICAL COLLEGE", "CITY COLLEGE", "DALLAS COLLEGE", "LONE STAR COLLEGE", "SAN JACINTO", "TARRANT COUNTY COLLEGE", "ST PHILIP", "SAN ANTONIO COLLEGE", "PALO ALTO COLLEGE", "NORTHWEST VISTA", "HILLSBOROUGH", "VALENCIA", "PHOENIX COLLEGE", "CHANDLER-GILBERT", "NORTHERN VIRGINIA", "GWINNETT TECH"])
            if office:
                continue
            is_community = row["CONTROL"] == "1" and not tcat and (row["ICLEVEL"] == "2" or community_name)
            for key, serving in matches:
                if serving and not is_community:
                    continue
                item = dict(record)
                item["serving"] = serving
                if is_community:
                    colleges[key]["community"].append(item)
                elif tcat or row["ICLEVEL"] != "1":
                    colleges[key]["vocational"].append(item)
                else:
                    colleges[key]["university"].append(item)
    for key in colleges:
        for level in ("community", "university", "vocational"):
            colleges[key][level].sort(key=lambda item: item["name"])
    return colleges


def main():
    lea = load_lea()
    lunch = load_lunch()
    high = load_high_schools(lea, lunch)
    colleges = load_ipeds()
    catalog = {}
    print("City school counts")
    for key, spec in CITY_MATCH.items():
        catalog[key] = {
            "scope": spec["scope"],
            "high": high[key]["high"],
            "community": colleges[key]["community"],
            "university": colleges[key]["university"],
            "vocational": high[key]["vocational"] + colleges[key]["vocational"],
        }
        counts = {level: len(catalog[key][level]) for level in ("high", "community", "university", "vocational")}
        print(key, counts)
        if not counts["high"] or not (counts["community"] or counts["university"] or counts["vocational"]):
            print("  WARNING sparse coverage")
    payload = json.dumps(catalog, ensure_ascii=False, separators=(",", ":"))
    OUT.write_text(
        "/** City school catalogs from NCES CCD 2024-25, IPEDS HD/IC 2024, IPEDS SFA 2023-24, and College Scorecard. Retrieved 2026-12-26. */\n"
        "export const retrieved='2026-12-26';\n"
        f"export const citySchools={payload};\n"
        "export const schoolLevels=[['high','High school','Trường trung học'],['community','Community college','Cao đẳng cộng đồng'],['university','University','Đại học'],['vocational','Học nghề','Career and technical']];\n"
        "export const schoolsFor=(state,city)=>citySchools[state+':'+city]||null;\n"
        "export function schoolById(state,city,level,id){const pack=schoolsFor(state,city);if(!pack)return null;return (pack[level]||[]).find(item=>item.id===id)||null;}\n"
        "export function schoolCounts(state,city){const pack=schoolsFor(state,city);if(!pack)return null;return {high:pack.high.length,community:pack.community.length,university:pack.university.length,vocational:pack.vocational.length};}\n",
        encoding="utf-8",
    )
    print("wrote", OUT, "bytes", OUT.stat().st_size)


if __name__ == "__main__":
    main()
