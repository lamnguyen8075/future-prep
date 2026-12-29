#!/usr/bin/env python3
"""Snapshot LinkedIn job posts for catalog cities."""
import json
import time
from pathlib import Path
import importlib.util

spec = importlib.util.spec_from_file_location("collect", Path(__file__).with_name("collect-jobs.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

OUT = Path("/tmp/hello-jobs/linkedin-jobs.json")


def main():
    out = {"retrieved": "2026-12-27", "places": []}
    for place in m.PLACES:
        print("PLACE", place["name"], flush=True)
        used = set()
        jobs = []
        for level, query in m.LI_QUERIES:
            try:
                items = m.li_search(place, query)
            except Exception as err:
                print("  LI search fail", query, err, flush=True)
                items = []
            time.sleep(m.SLEEP_LI)
            for item in m.pick(items, level, used, 1, place):
                try:
                    detail = m.li_detail(item["url"])
                except Exception as err:
                    print("  LI detail fail", item["url"], err, flush=True)
                    continue
                time.sleep(m.SLEEP_LI)
                title = detail["title"] or item["title"]
                desc = detail["description"]
                if len(desc) < 40:
                    continue
                jobs.append({
                    "level": m.classify(title, desc) or level,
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
