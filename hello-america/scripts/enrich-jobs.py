#!/usr/bin/env python3
"""Fill LinkedIn fallback descriptions from public job view pages."""
import html as htmllib
import json
import re
import time
import urllib.request
from pathlib import Path
import importlib.util

spec = importlib.util.spec_from_file_location("expand", Path(__file__).with_name("expand-jobs.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

OUT = Path("/tmp/hello-jobs/expand-jobs.json")
SLEEP = 2.6


def needs_enrich(job):
    return job.get("source") == "LinkedIn" and "Open the original LinkedIn posting" in (job.get("description") or "")


def view_detail(job):
    html = m.fetch(job["url"], tries=4)
    title = company = location = desc = pay = ""
    for raw in re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', html):
        try:
            data = json.loads(raw)
        except Exception:
            continue
        if not isinstance(data, dict) or data.get("@type") != "JobPosting":
            continue
        title = m.base.textify(data.get("title") or "")
        company = m.base.textify((data.get("hiringOrganization") or {}).get("name") or "")
        loc = data.get("jobLocation") or {}
        if isinstance(loc, list):
            loc = loc[0] if loc else {}
        address = (loc or {}).get("address") or {}
        bits = [address.get("addressLocality"), address.get("addressRegion")]
        location = ", ".join(x for x in bits if x)
        desc = m.base.textify(htmllib.unescape(data.get("description") or ""))
        salary = data.get("baseSalary") or {}
        value = salary.get("value") if isinstance(salary, dict) else {}
        if isinstance(value, dict) and (value.get("minValue") or value.get("value")):
            unit = salary.get("unitText") or ""
            low = value.get("minValue") or value.get("value")
            high = value.get("maxValue")
            pay = f"${low}" + (f" - ${high}" if high else "") + (f" {unit.lower()}" if unit else "")
        break
    if len(desc) < 40:
        markup = re.search(r'show-more-less-html__markup[^>]*>([\s\S]*?)</div>', html)
        desc = m.base.textify(htmllib.unescape(markup.group(1) if markup else ""))
    if not pay:
        pay = m.base.pay_from(desc)
    if len(desc) < 40:
        return None
    return {
        "title": title or job["title"],
        "company": company or job.get("company") or "",
        "location": location or job.get("location") or "",
        "description": desc[:900],
        "pay": pay,
    }


def main():
    data = json.loads(OUT.read_text())
    todo = [(place, job) for place in data["places"] for job in place["jobs"] if needs_enrich(job)]
    print("ENRICH", len(todo), flush=True)
    done = 0
    for place, job in todo:
        try:
            detail = view_detail(job)
        except Exception as err:
            print("  fail", job.get("url"), err, flush=True)
            time.sleep(6)
            continue
        time.sleep(SLEEP)
        if not detail:
            continue
        job["title"] = detail["title"]
        job["company"] = detail["company"]
        job["location"] = detail["location"] or job.get("location") or ""
        job["description"] = detail["description"]
        if detail.get("pay"):
            job["pay"] = detail["pay"]
        done += 1
        if done % 25 == 0:
            OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2))
            left = sum(1 for p in data["places"] for j in p["jobs"] if needs_enrich(j))
            print("  saved", done, "left", left, flush=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2))
    left = sum(1 for p in data["places"] for j in p["jobs"] if needs_enrich(j))
    print("WROTE", OUT, "enriched", done, "left", left)


if __name__ == "__main__":
    main()
