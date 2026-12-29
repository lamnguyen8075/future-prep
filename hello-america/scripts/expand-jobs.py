#!/usr/bin/env python3
"""Collect more public job posts so each city has about 20 per Easy/Medium/Hard."""
import html as htmllib
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

import importlib.util

spec = importlib.util.spec_from_file_location("collect", Path(__file__).with_name("collect-jobs.py"))
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)

OUT = Path("/tmp/hello-jobs/expand-jobs.json")
EXISTING = Path("/tmp/hello-jobs/existing-jobs.json")
TARGET = 20
SLEEP_CL = 0.5
SLEEP_LI = 3.6
SLEEP_DETAIL = 2.4
LI_DETAIL = True

QUERIES = {
    "easy": [
        "cashier",
        "janitor",
        "cleaner",
        "housekeeper",
        "stocker",
        "warehouse",
        "delivery driver",
        "dishwasher",
        "retail associate",
        "package handler",
        "food service",
        "security guard",
    ],
    "medium": [
        "library assistant",
        "librarian",
        "administrative assistant",
        "receptionist",
        "office clerk",
        "office assistant",
        "secretary",
        "customer service",
        "front desk",
        "data entry",
        "school secretary",
        "records clerk",
    ],
    "hard": [
        "automotive mechanic",
        "HVAC technician",
        "maintenance technician",
        "electrician",
        "diesel mechanic",
        "plumber",
        "welder",
        "appliance technician",
        "automotive technician",
        "facilities technician",
    ],
}

HARD = re.compile(
    r"mechanic|hvac|electrician|plumber|cnc|welder|diesel|maintenance tech|automotive tech|auto tech|facilities tech|appliance tech|service technician|hvac tech|maintenance technician|body repair tech",
    re.I,
)
MEDIUM = re.compile(
    r"librar|administ|secretary|receptionist|office clerk|office assistant|office manager|school clerk|school secretary|records clerk|front desk|customer service|data entry|file clerk|staff assistant",
    re.I,
)
EASY = re.compile(
    r"cashier|cleaner|janitor|custod|stocker|stock clerk|grocery|delivery driver|delivery|warehouse|laborer|housekeep|porter|bagger|dishwasher|\bcook\b|retail associate|package handler|food service|security guard|crew member|team member|stocker",
    re.I,
)
SKIP = re.compile(
    r"student worker|work study|graduate student|surrogat|gift of life|egg donor|onlyfans|crypto|intern\b|internship|owner operator|\bcdl\b|1099|independent contractor|tobacco study|paid study|residual income|work from home|\bremote\b|commission only|alaska|prudhoe|hiring all positions|make money|\$\$\$|instructor|teacher",
    re.I,
)
CATALOG_CITIES = [
    "houston", "dallas", "fort worth", "austin", "san antonio", "charlotte", "greensboro",
    "high point", "raleigh", "durham", "winston-salem", "winston salem", "greenville",
    "spartanburg", "rock hill", "columbia", "charleston", "atlanta", "lawrenceville",
    "duluth", "norcross", "gainesville", "savannah", "westminster", "garden grove",
    "san jose", "sacramento", "fresno", "nashville", "chattanooga", "memphis",
]
METRO = {
    "Houston": ["harris county", "greater houston", "houston area"],
    "Dallas": ["dallas county", "dfw", "dallas-fort worth", "dallas fort worth"],
    "Fort Worth": ["tarrant county", "dfw", "dallas-fort worth"],
    "Austin": ["travis county", "greater austin"],
    "San Antonio": ["bexar county", "greater san antonio"],
    "Charlotte": ["mecklenburg", "charlotte metro"],
    "Greensboro": ["guilford", "piedmont triad"],
    "High Point": ["guilford", "highpoint"],
    "Raleigh": ["wake county", "research triangle"],
    "Durham": ["durham county", "research triangle"],
    "Winston-Salem": ["forsyth", "winston salem"],
    "Greenville": ["greenville county", "upstate"],
    "Spartanburg": ["spartanburg county"],
    "Rock Hill": ["york county"],
    "Columbia": ["richland", "columbia sc"],
    "Charleston": ["charleston county", "north charleston", "charleston sc"],
    "Atlanta": ["fulton", "atlanta metro", "metro atlanta"],
    "Lawrenceville": ["gwinnett"],
    "Duluth": ["gwinnett"],
    "Norcross": ["gwinnett"],
    "Gainesville": ["hall county"],
    "Savannah": ["chatham"],
    "Westminster": ["orange county", "little saigon"],
    "Garden Grove": ["orange county"],
    "San Jose": ["santa clara", "south bay", "san josé"],
    "Sacramento": ["sacramento county"],
    "Fresno": ["fresno county"],
    "Nashville": ["davidson", "nashville metro"],
    "Chattanooga": ["hamilton county"],
    "Memphis": ["shelby county", "memphis metro"],
}


def classify(title, desc=""):
    title = title or ""
    if SKIP.search(title):
        return ""
    if HARD.search(title):
        return "hard"
    if EASY.search(title):
        return "easy"
    if MEDIUM.search(title):
        return "medium"
    return ""


def bucket(title):
    t = (title or "").lower()
    rules = [
        ("cashier", r"cashier|thu ngân"),
        ("cleaner", r"clean|janitor|custod|housekeep|vệ sinh"),
        ("stocker", r"stock|grocery|shelf|stocker"),
        ("warehouse", r"warehouse|kho|forklift|material handler|package handler"),
        ("delivery", r"deliver|driver|courier|giao hàng"),
        ("food", r"cook|dishwasher|food service|kitchen|server|barista"),
        ("retail", r"retail|sales associate|team member|crew"),
        ("security", r"security|guard"),
        ("library", r"librar|thư viện|media center|media assistant"),
        ("admin", r"administ|hành chính|office assistant|office clerk|staff assistant"),
        ("reception", r"receptionist|front desk|lễ tân"),
        ("secretary", r"secretary|thư ký"),
        ("customer", r"customer service|call center"),
        ("records", r"records|data entry|file clerk"),
        ("mechanic", r"mechanic|thợ máy|automotive tech|auto tech"),
        ("hvac", r"hvac|điện lạnh|air condition"),
        ("electric", r"electric|thợ điện"),
        ("plumb", r"plumb|thợ ống"),
        ("maint", r"maintenance|bảo trì|facilities"),
        ("weld", r"weld|cnc"),
    ]
    for name, pat in rules:
        if re.search(pat, t):
            return name
    words = re.findall(r"[a-z0-9]+", t)
    return " ".join(words[:3]) or "other"


def near(place, location, title=""):
    blob = f"{location} {title}".lower()
    city = place["name"].lower()
    if city in blob or city.replace("-", " ") in blob:
        return True
    loc = (location or "").lower()
    others = [c for c in CATALOG_CITIES if c != city and c not in city and city not in c]
    if any(c in loc for c in others):
        return False
    aliases = METRO.get(place["name"], [])
    if any(a in blob for a in aliases):
        return True
    vague = (not loc.strip()) or bool(re.search(r"metro|area|county|remote|united states", loc))
    if vague:
        return True
    states = {
        "Texas": ["tx", "texas"],
        "North Carolina": ["nc", "north carolina"],
        "South Carolina": ["sc", "south carolina"],
        "Georgia": ["ga", "georgia"],
        "California": ["ca", "california"],
        "Tennessee": ["tn", "tennessee"],
    }
    return any(re.search(r"\b" + tok + r"\b", loc) for tok in states.get(place["state"], []))


def fetch(url, tries=4):
    last = None
    for i in range(tries):
        req = urllib.request.Request(
            url,
            headers={"User-Agent": base.UA, "Accept-Language": "en-US,en;q=0.9"},
        )
        try:
            with urllib.request.urlopen(req, timeout=25) as res:
                return res.read().decode("utf-8", "replace")
        except Exception as err:
            last = err
            wait = 12 * (i + 1) if "429" in str(err) else 1.6 * (i + 1)
            print("  retry", wait, url[:90], err, flush=True)
            time.sleep(wait)
    raise last


def cl_search(place, query):
    q = f"{place['clq']} {query}".strip()
    url = "https://www.craigslist.org/search/area/{}?cat=jjj&query={}".format(
        place["cl"], urllib.parse.quote(q)
    )
    html = fetch(url)
    items = []
    for block in re.findall(r'<li class="cl-static-search-result"[\s\S]*?</li>', html):
        href = re.search(r'href="([^"]+)"', block)
        title_m = re.search(r'<div class="title">([^<]+)</div>', block)
        loc_m = re.search(r'<div class="location">\s*([^<]*)</div>', block)
        if not href or not title_m:
            continue
        title = htmllib.unescape(title_m.group(1)).strip()
        if base.SPAM.search(title) or SKIP.search(title) or not classify(title):
            continue
        items.append({
            "title": title,
            "url": href.group(1).split("?")[0],
            "company": "",
            "location": base.textify(loc_m.group(1) if loc_m else "") or f"{place['name']}, {place['state']}",
            "source": "Craigslist",
        })
    return items


def li_search(place, query, start=0):
    url = (
        "https://www.linkedin.com/jobs-guest/jobs/api/seeMoreJobPostings/search?"
        "keywords={}&location={}&start={}"
    ).format(urllib.parse.quote(query), urllib.parse.quote(place["linkedin"]), start)
    html = fetch(url)
    items = []
    blocks = re.split(r'<div class="base-card ', html)
    for block in blocks[1:]:
        job_id = re.search(r'data-entity-urn="urn:li:jobPosting:(\d+)"', block)
        href = re.search(r'href="(https://[^"]*linkedin\.com/jobs/view/[^"?]+)', block)
        title_m = re.search(r'base-search-card__title[^>]*>([\s\S]*?)</h3>', block)
        company_m = re.search(r'base-search-card__subtitle[\s\S]*?<a[^>]*>([\s\S]*?)</a>', block)
        loc_m = re.search(r'job-search-card__location[^>]*>([\s\S]*?)</span>', block)
        title = base.textify(title_m.group(1) if title_m else "")
        if not title or not (href or job_id) or base.SPAM.search(title) or SKIP.search(title) or not classify(title):
            continue
        url_job = href.group(1).split("?")[0] if href else f"https://www.linkedin.com/jobs/view/{job_id.group(1)}"
        items.append({
            "title": title,
            "url": url_job,
            "id": job_id.group(1) if job_id else "",
            "company": base.textify(company_m.group(1) if company_m else ""),
            "location": base.textify(loc_m.group(1) if loc_m else "") or f"{place['name']}, {place['state']}",
            "source": "LinkedIn",
        })
    seen = set()
    unique = []
    for item in items:
        if item["url"] in seen:
            continue
        seen.add(item["url"])
        unique.append(item)
    return unique


def li_detail(item):
    job_id = item.get("id") or ""
    if not job_id:
        m = re.search(r"(\d{8,})", item["url"])
        job_id = m.group(1) if m else ""
    html = fetch("https://www.linkedin.com/jobs-guest/jobs/api/jobPosting/" + job_id, tries=2)
    if re.search(r"No longer accepting applications", html, re.I):
        return None
    title = re.search(r'top-card-layout__title[^>]*>([\s\S]*?)</h2>', html)
    desc = re.search(r'show-more-less-html__markup[^>]*>([\s\S]*?)</div>', html)
    company = re.search(r'topcard__org-name-link[^>]*>([\s\S]*?)</a>', html)
    loc = re.search(r'topcard__flavor topcard__flavor--bullet[^>]*>([\s\S]*?)</span>', html)
    salary = re.search(r'compensation__salary[^>]*>([\s\S]*?)</', html)
    text = base.textify(desc.group(1) if desc else "")
    pay = base.textify(salary.group(1)) if salary else base.pay_from(text)
    return {
        "title": base.textify(title.group(1)) if title else item["title"],
        "company": base.textify(company.group(1)) if company else item.get("company", ""),
        "location": base.textify(loc.group(1)) if loc else item.get("location", ""),
        "description": text[:900],
        "pay": pay,
    }


def cl_detail(url):
    html = fetch(url)
    title = re.search(r'id="titletextonly">([^<]+)', html)
    body = re.search(r'id="postingbody"[^>]*>([\s\S]*?)</section>', html)
    comp = re.search(r'compensation:</span>\s*<span class="valu">\s*([^<]+)', html)
    desc = base.textify(body.group(1) if body else "")
    desc = re.sub(r"^QR Code Link to This Post\s*", "", desc)
    raw_pay = comp.group(1).strip() if comp else ""
    pay = raw_pay if "$" in raw_pay or re.search(r"hour|year|week|discuss", raw_pay, re.I) else ""
    pay = pay or base.pay_from(desc) or raw_pay
    return {
        "title": htmllib.unescape(title.group(1)).strip() if title else "",
        "description": desc[:900],
        "pay": pay,
        "company": "",
        "location": "",
    }


def load_existing():
    data = json.loads(EXISTING.read_text())
    by_city = {}
    for places in data.values():
        for place in places:
            by_city[place["name"]] = place.get("jobs") or []
    return by_city


def diversify_pick(candidates, existing_jobs, need):
    have_buckets = {}
    for job in existing_jobs:
        have_buckets[bucket(job.get("title", ""))] = have_buckets.get(bucket(job.get("title", "")), 0) + 1
    unused = list(candidates)
    chosen = []
    while unused and len(chosen) < need:
        unused.sort(key=lambda item: (have_buckets.get(bucket(item["title"]), 0), 0 if item.get("source") == "LinkedIn" else 1, item.get("company") or "", item["title"]))
        item = unused.pop(0)
        chosen.append(item)
        key = bucket(item["title"])
        have_buckets[key] = have_buckets.get(key, 0) + 1
    return chosen


def save(out):
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2))


def main():
    Path("/tmp/hello-jobs").mkdir(parents=True, exist_ok=True)
    existing = load_existing()
    out = {"retrieved": "2026-12-28", "places": []}
    done = set()
    if OUT.exists():
        prev = json.loads(OUT.read_text())
        out = prev
        done = {p["name"] for p in prev.get("places", [])}
        print("RESUME", len(done), "places", flush=True)

    for place in base.PLACES:
        if place["name"] in done:
            continue
        print("PLACE", place["name"], flush=True)
        current = existing.get(place["name"], [])
        counts = {lv: sum(1 for j in current if (j.get("level") or classify(j.get("title", ""), j.get("description", "")) or "easy") == lv) for lv in ("easy", "medium", "hard")}
        used = {j.get("url") for j in current}
        jobs = []
        candidates = {lv: [] for lv in ("easy", "medium", "hard")}

        for level, queries in QUERIES.items():
            still = TARGET - counts[level]
            if still <= 0:
                continue
            for query in queries:
                try:
                    found = cl_search(place, query)
                except Exception as err:
                    print("  CL search fail", query, err, flush=True)
                    found = []
                time.sleep(SLEEP_CL)
                for item in found:
                    if item["url"] in used:
                        continue
                    if not near(place, item.get("location", ""), item.get("title", "")):
                        continue
                    if classify(item["title"]) != level:
                        continue
                    used.add(item["url"])
                    candidates[level].append(item)
                if len(candidates[level]) >= still + 6:
                    break

        for level, queries in QUERIES.items():
            still = TARGET - counts[level]
            if still <= 0 or len(candidates[level]) >= still + 4:
                continue
            for query in queries:
                if len(candidates[level]) >= still + 10:
                    break
                for start in (0, 10):
                    try:
                        found = li_search(place, query, start)
                    except Exception as err:
                        print("  LI search fail", query, start, err, flush=True)
                        found = []
                    time.sleep(SLEEP_LI)
                    if not found:
                        break
                    for item in found:
                        if item["url"] in used:
                            continue
                        if not near(place, item.get("location", ""), item.get("title", "")):
                            continue
                        if classify(item["title"]) != level:
                            continue
                        used.add(item["url"])
                        candidates[level].append(item)
                    if len(candidates[level]) >= still + 10:
                        break

        for level in ("easy", "medium", "hard"):
            need = max(0, TARGET - counts[level])
            existing_level = [j for j in current if (j.get("level") or "easy") == level]
            picks = diversify_pick(candidates[level], existing_level, need + 6)
            print("  candidates", level, len(candidates[level]), "need", need, "picks", len(picks), flush=True)
            for item in picks:
                if sum(1 for j in jobs if j["level"] == level) >= need:
                    break
                detail = None
                if item["source"] == "LinkedIn" and not LI_DETAIL:
                    detail = None
                else:
                    try:
                        detail = li_detail(item) if item["source"] == "LinkedIn" else cl_detail(item["url"])
                    except Exception as err:
                        print("  detail fail", item["url"], err, flush=True)
                        if item["source"] == "LinkedIn" and "429" in str(err):
                            globals()["LI_DETAIL"] = False
                        time.sleep(SLEEP_DETAIL)
                    time.sleep(SLEEP_DETAIL if item["source"] == "LinkedIn" else SLEEP_CL)
                if not detail:
                    if item["source"] != "LinkedIn":
                        continue
                    detail = {
                        "title": item["title"],
                        "company": item.get("company") or "",
                        "location": item.get("location") or "",
                        "description": f"{item['title']} at {item.get('company') or 'the employer'} in {item.get('location') or place['name']}. Open the original LinkedIn posting for the full job description and how to apply.",
                        "pay": "",
                    }
                title = detail.get("title") or item["title"]
                desc = detail.get("description") or ""
                if len(desc) < 40 or SKIP.search(title + " " + desc):
                    continue
                loc = detail.get("location") or item.get("location") or f"{place['name']}, {place['state']}"
                if not near(place, loc, title):
                    continue
                if classify(title) != level:
                    continue
                jobs.append({
                    "level": level,
                    "title": title,
                    "company": detail.get("company") or item.get("company") or "",
                    "location": loc,
                    "pay": detail.get("pay") or "",
                    "description": desc,
                    "source": item["source"],
                    "url": item["url"],
                })
        print("  added", len(jobs), {lv: sum(1 for j in jobs if j["level"] == lv) for lv in ("easy", "medium", "hard")}, "had", counts, flush=True)
        out["places"].append({**place, "jobs": jobs})
        save(out)
    print("WROTE", OUT, "places", len(out["places"]), "jobs", sum(len(p["jobs"]) for p in out["places"]))


if __name__ == "__main__":
    main()
