#!/usr/bin/env python3
"""Snapshot public Craigslist and LinkedIn job posts for catalog cities."""
import html as htmllib
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
OUT = Path("/tmp/hello-jobs/board-jobs.json")
SLEEP_CL = 0.4
SLEEP_LI = 2.8

PLACES = [
    {"key": "TX:Houston", "name": "Houston", "state": "Texas", "linkedin": "Houston, Texas", "cl": "houston", "clq": ""},
    {"key": "TX:Dallas–Fort Worth", "name": "Dallas", "state": "Texas", "linkedin": "Dallas, Texas", "cl": "dallas", "clq": ""},
    {"key": "TX:Dallas–Fort Worth", "name": "Fort Worth", "state": "Texas", "linkedin": "Fort Worth, Texas", "cl": "dallas", "clq": "Fort Worth"},
    {"key": "TX:Austin", "name": "Austin", "state": "Texas", "linkedin": "Austin, Texas", "cl": "austin", "clq": ""},
    {"key": "TX:San Antonio", "name": "San Antonio", "state": "Texas", "linkedin": "San Antonio, Texas", "cl": "sanantonio", "clq": ""},
    {"key": "NC:Charlotte", "name": "Charlotte", "state": "North Carolina", "linkedin": "Charlotte, North Carolina", "cl": "charlotte", "clq": ""},
    {"key": "NC:Greensboro–High Point", "name": "Greensboro", "state": "North Carolina", "linkedin": "Greensboro, North Carolina", "cl": "greensboro", "clq": ""},
    {"key": "NC:Greensboro–High Point", "name": "High Point", "state": "North Carolina", "linkedin": "High Point, North Carolina", "cl": "greensboro", "clq": "High Point"},
    {"key": "NC:Raleigh–Durham", "name": "Raleigh", "state": "North Carolina", "linkedin": "Raleigh, North Carolina", "cl": "raleigh", "clq": ""},
    {"key": "NC:Raleigh–Durham", "name": "Durham", "state": "North Carolina", "linkedin": "Durham, North Carolina", "cl": "raleigh", "clq": "Durham"},
    {"key": "NC:Winston-Salem", "name": "Winston-Salem", "state": "North Carolina", "linkedin": "Winston-Salem, North Carolina", "cl": "winstonsalem", "clq": ""},
    {"key": "SC:Greenville–Spartanburg", "name": "Greenville", "state": "South Carolina", "linkedin": "Greenville, South Carolina", "cl": "greenville", "clq": ""},
    {"key": "SC:Greenville–Spartanburg", "name": "Spartanburg", "state": "South Carolina", "linkedin": "Spartanburg, South Carolina", "cl": "greenville", "clq": "Spartanburg"},
    {"key": "SC:Rock Hill", "name": "Rock Hill", "state": "South Carolina", "linkedin": "Rock Hill, South Carolina", "cl": "charlotte", "clq": "Rock Hill"},
    {"key": "SC:Columbia", "name": "Columbia", "state": "South Carolina", "linkedin": "Columbia, South Carolina", "cl": "columbia", "clq": ""},
    {"key": "SC:Charleston", "name": "Charleston", "state": "South Carolina", "linkedin": "Charleston, South Carolina", "cl": "charleston", "clq": ""},
    {"key": "GA:Atlanta–Gwinnett County", "name": "Atlanta", "state": "Georgia", "linkedin": "Atlanta, Georgia", "cl": "atlanta", "clq": ""},
    {"key": "GA:Atlanta–Gwinnett County", "name": "Lawrenceville", "state": "Georgia", "linkedin": "Lawrenceville, Georgia", "cl": "atlanta", "clq": "Lawrenceville"},
    {"key": "GA:Atlanta–Gwinnett County", "name": "Duluth", "state": "Georgia", "linkedin": "Duluth, Georgia", "cl": "atlanta", "clq": "Duluth"},
    {"key": "GA:Atlanta–Gwinnett County", "name": "Norcross", "state": "Georgia", "linkedin": "Norcross, Georgia", "cl": "atlanta", "clq": "Norcross"},
    {"key": "GA:Gainesville", "name": "Gainesville", "state": "Georgia", "linkedin": "Gainesville, Georgia", "cl": "atlanta", "clq": "Gainesville"},
    {"key": "GA:Savannah", "name": "Savannah", "state": "Georgia", "linkedin": "Savannah, Georgia", "cl": "savannah", "clq": ""},
    {"key": "CA:Westminster–Garden Grove", "name": "Westminster", "state": "California", "linkedin": "Westminster, California", "cl": "orangecounty", "clq": "Westminster"},
    {"key": "CA:Westminster–Garden Grove", "name": "Garden Grove", "state": "California", "linkedin": "Garden Grove, California", "cl": "orangecounty", "clq": "Garden Grove"},
    {"key": "CA:San Jose", "name": "San Jose", "state": "California", "linkedin": "San Jose, California", "cl": "sfbay", "clq": "San Jose"},
    {"key": "CA:Sacramento", "name": "Sacramento", "state": "California", "linkedin": "Sacramento, California", "cl": "sacramento", "clq": ""},
    {"key": "CA:Fresno", "name": "Fresno", "state": "California", "linkedin": "Fresno, California", "cl": "fresno", "clq": ""},
    {"key": "TN:Nashville", "name": "Nashville", "state": "Tennessee", "linkedin": "Nashville, Tennessee", "cl": "nashville", "clq": ""},
    {"key": "TN:Chattanooga", "name": "Chattanooga", "state": "Tennessee", "linkedin": "Chattanooga, Tennessee", "cl": "chattanooga", "clq": ""},
    {"key": "TN:Memphis", "name": "Memphis", "state": "Tennessee", "linkedin": "Memphis, Tennessee", "cl": "memphis", "clq": ""},
]

QUERIES = [
    ("easy", "cashier"),
    ("easy", "cleaner"),
    ("easy", "stocker"),
    ("easy", "delivery driver"),
    ("medium", "library assistant"),
    ("medium", "administrative assistant"),
    ("hard", "automotive mechanic"),
    ("hard", "HVAC technician"),
]
LI_QUERIES = [
    ("easy", "cashier"),
    ("easy", "cleaner"),
    ("medium", "library assistant"),
    ("medium", "administrative assistant"),
    ("hard", "automotive mechanic"),
    ("hard", "HVAC technician"),
]

SPAM = re.compile(r"surrogat|gift of life|egg donor|onlyfans|crypto|work from home \$|make \$\d", re.I)
HARD = re.compile(r"mechanic|technician|hvac|electrician|plumber|cnc|maintenance tech|automotive tech|diesel", re.I)
MEDIUM = re.compile(r"librar|administ|secretary|receptionist|office clerk|office assistant|school clerk|records clerk", re.I)
EASY = re.compile(r"cashier|cleaner|janitor|custod|stocker|stock clerk|grocery|delivery|warehouse|labor|housekeep|porter|bagger|shelf", re.I)


def fetch(url, tries=5):
    last = None
    for i in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"})
        try:
            with urllib.request.urlopen(req, timeout=25) as res:
                return res.read().decode("utf-8", "replace")
        except Exception as err:
            last = err
            wait = 4 * (i + 1) if "429" in str(err) else 1.5 * (i + 1)
            time.sleep(wait)
    raise last


def textify(raw):
    raw = re.sub(r"<br\s*/?>", "\n", raw, flags=re.I)
    raw = re.sub(r"<[^>]+>", " ", raw)
    raw = htmllib.unescape(raw)
    return re.sub(r"\s+", " ", raw).strip()


def classify(title, desc=""):
    blob = f"{title} {desc}"
    if HARD.search(blob):
        return "hard"
    if MEDIUM.search(blob):
        return "medium"
    if EASY.search(blob):
        return "easy"
    return ""


def pay_from(text):
    m = re.search(r"\$\s?\d[\d,]*(?:\.\d+)?(?:\s*[-–to]+\s*\$?\s?\d[\d,]*(?:\.\d+)?)?\s*(?:/\s*(?:hr|hour|hours)|an hour|per hour|/year|a year|annually)?", text, re.I)
    return m.group(0).replace("  ", " ") if m else ""


def cl_search(place, query):
    q = f"{place['clq']} {query}".strip()
    url = "https://www.craigslist.org/search/area/{}?cat=jjj&query={}".format(place["cl"], urllib.parse.quote(q))
    html = fetch(url)
    items = []
    for m in re.finditer(r'<li class="cl-static-search-result" title="([^"]*)">\s*<a href="([^"]+)">\s*<div class="title">([^<]+)</div>[\s\S]*?<div class="location">\s*([^<]*)</div>', html):
        title = htmllib.unescape(m.group(3)).strip()
        if SPAM.search(title):
            continue
        items.append({"title": title, "url": m.group(2).split("?")[0], "location": textify(m.group(4)) or f"{place['name']}, {place['state']}"})
    return items


def cl_detail(url):
    html = fetch(url)
    title = re.search(r'id="titletextonly">([^<]+)', html)
    body = re.search(r'id="postingbody"[^>]*>([\s\S]*?)</section>', html)
    comp = re.search(r'compensation:</span>\s*<span class="valu">\s*([^<]+)', html)
    desc = textify(body.group(1) if body else "")
    desc = re.sub(r"^QR Code Link to This Post\s*", "", desc)
    raw_pay = comp.group(1).strip() if comp else ""
    pay = raw_pay if "$" in raw_pay or re.search(r"hour|year|week|discuss", raw_pay, re.I) else ""
    pay = pay or pay_from(desc) or raw_pay
    return {
        "title": htmllib.unescape(title.group(1)).strip() if title else "",
        "description": desc[:900],
        "pay": pay,
    }


def li_search(place, query):
    url = "https://www.linkedin.com/jobs/search/?keywords={}&location={}".format(
        urllib.parse.quote(query), urllib.parse.quote(place["linkedin"])
    )
    html = fetch(url)
    items = []
    ld = re.search(r'<script type="application/ld\+json">(\{"@context":"https://schema.org","@type":"ItemList".*?)</script>', html)
    if ld:
        try:
            data = json.loads(ld.group(1))
            for row in data.get("itemListElement", []):
                title = textify(row.get("name") or "")
                href = (row.get("url") or "").split("?")[0]
                if not title or not href or SPAM.search(title):
                    continue
                items.append({
                    "title": title,
                    "url": href,
                    "company": textify(row.get("disambiguatingDescription") or ""),
                    "location": textify(row.get("description") or "") or f"{place['name']}, {place['state']}",
                })
            if items:
                return items
        except Exception:
            pass
    hrefs = re.findall(r'href="(https://[^"]*linkedin\.com/jobs/view/[^"?]+)', html)
    titles = [textify(t) for t in re.findall(r'base-search-card__title[^>]*>\s*([^<]+)', html)]
    companies = [textify(t) for t in re.findall(r'base-search-card__subtitle[\s\S]*?<a[^>]*>\s*([^<]+)', html)]
    locs = [textify(t) for t in re.findall(r'job-search-card__location[^>]*>\s*([^<]+)', html)]
    for i, href in enumerate(hrefs):
        title = titles[i] if i < len(titles) else ""
        if not title or SPAM.search(title):
            continue
        items.append({
            "title": title,
            "url": href.split("?")[0],
            "company": companies[i] if i < len(companies) else "",
            "location": locs[i] if i < len(locs) else f"{place['name']}, {place['state']}",
        })
    return items


def li_detail(url):
    html = fetch(url)
    title = re.search(r"<title>([^<]+)", html)
    desc = re.search(r'show-more-less-html__markup[^>]*>([\s\S]*?)</div>', html)
    company = re.search(r'topcard__org-name-link[^>]*>\s*([^<]+)', html)
    loc = re.search(r'topcard__flavor topcard__flavor--bullet[^>]*>\s*([^<]+)', html)
    salary = re.search(r'compensation__salary[^>]*>\s*([^<]+)', html)
    text = textify(desc.group(1) if desc else "")
    pay = textify(salary.group(1)) if salary else pay_from(text)
    raw_title = textify(title.group(1)).split(" | ")[0] if title else ""
    raw_title = re.sub(r"\s+at\s+.*$", "", raw_title)
    return {
        "title": raw_title,
        "company": textify(company.group(1)) if company else "",
        "location": textify(loc.group(1)) if loc else "",
        "description": text[:900],
        "pay": pay,
    }


def near(place, location, title=""):
    blob = f"{location} {title}".lower()
    city = place["name"].lower()
    if city in blob:
        return True
    aliases = {
        "Winston-Salem": ["winston salem", "winstonsalem"],
        "San Jose": ["san josé", "san jose"],
        "Fort Worth": ["ft worth", "ft. worth"],
        "High Point": ["highpoint"],
    }
    return any(a in blob for a in aliases.get(place["name"], []))


def pick(items, level, used, limit=2, place=None):
    chosen = []
    for item in items:
        if item["url"] in used:
            continue
        if place and not near(place, item.get("location", ""), item.get("title", "")):
            continue
        got = classify(item["title"])
        if got and got != level:
            continue
        chosen.append(item)
        used.add(item["url"])
        if len(chosen) >= limit:
            break
    return chosen


def main():
    Path("/tmp/hello-jobs").mkdir(parents=True, exist_ok=True)
    out = {"retrieved": "2026-12-27", "places": []}
    for place in PLACES:
        print("PLACE", place["name"], flush=True)
        used = set()
        jobs = []
        for level, query in QUERIES:
            try:
                cl_items = cl_search(place, query)
            except Exception as err:
                print("  CL search fail", query, err, flush=True)
                cl_items = []
            time.sleep(SLEEP_CL)
            for item in pick(cl_items, level, used, 1, place):
                try:
                    detail = cl_detail(item["url"])
                except Exception as err:
                    print("  CL detail fail", item["url"], err, flush=True)
                    continue
                time.sleep(SLEEP_CL)
                title = detail["title"] or item["title"]
                desc = detail["description"]
                if len(desc) < 40:
                    continue
                jobs.append({
                    "level": classify(title, desc) or level,
                    "title": title,
                    "company": "",
                    "location": item["location"],
                    "pay": detail["pay"],
                    "description": desc,
                    "source": "Craigslist",
                    "url": item["url"],
                })
        for level, query in LI_QUERIES:
            try:
                li_items = li_search(place, query)
            except Exception as err:
                print("  LI search fail", query, err, flush=True)
                li_items = []
            time.sleep(SLEEP_LI)
            for item in pick(li_items, level, used, 1, place):
                try:
                    detail = li_detail(item["url"])
                except Exception as err:
                    print("  LI detail fail", item["url"], err, flush=True)
                    continue
                time.sleep(SLEEP_LI)
                title = detail["title"] or item["title"]
                desc = detail["description"]
                if len(desc) < 40:
                    continue
                jobs.append({
                    "level": classify(title, desc) or level,
                    "title": title,
                    "company": detail["company"] or item.get("company", ""),
                    "location": detail["location"] or item["location"],
                    "pay": detail["pay"],
                    "description": desc,
                    "source": "LinkedIn",
                    "url": item["url"],
                })
        print("  jobs", len(jobs), {lv: sum(1 for j in jobs if j["level"] == lv) for lv in ("easy", "medium", "hard")}, flush=True)
        out["places"].append({**place, "jobs": jobs})
        OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2))
    print("WROTE", OUT, "places", len(out["places"]), "jobs", sum(len(p["jobs"]) for p in out["places"]))


if __name__ == "__main__":
    main()
