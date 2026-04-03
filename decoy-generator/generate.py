#!/usr/bin/env python3
"""
generate.py
Simple decoy persona generator (no external deps).

Creates decoy_personas JSON at decoy-generator/sample_personas.json

Usage:
  python generate.py            # creates 20 personas
  python generate.py -n 50     # create 50
  python generate.py --load    # after writing, POST to http://localhost:4000/api/agdp/load-sample
  python generate.py -n 10 --api http://127.0.0.1:4000
"""

import json
import random
import argparse
import uuid
import time
import urllib.request
import urllib.error
import urllib.parse
from pathlib import Path

OUT_PATH = Path(__file__).resolve().parent / "sample_personas.json"

FIRST = [
    "Aarav","Ishaan","Kavya","Saanvi","Arjun","Diya","Neil","Rhea","Vikram","Priya",
    "Karan","Ananya","Rohan","Maya","Sameer","Isha","Rahul","Tara","Nikhil","Leena"
]
LAST = [
    "Sharma","Iyer","Patel","Singh","Gupta","Kapoor","Reddy","Nair","Chakraborty","Desai",
    "Verma","Bose","Joshi","Agarwal","Kumar","Mehta","Pandey","Saxena","Nambiar","Shah"
]
TITLES = [
    "Software Engineer","SRE","Security Analyst","Product Manager","Finance Associate",
    "HR Specialist","Data Scientist","DevOps Engineer","Sales Executive","Marketing Lead"
]
COMPANIES = [
    "AcmeCorp","Bluewave Technologies","Novus Systems","Asterion Labs","QuantumWorks",
    "Orchid Financial","Nimbus Solutions","PineTree Logistics","Zenith Healthcare","Axiom Media"
]
BIOS = [
    "Enthusiastic about secure systems and automation.",
    "Product-minded engineer who loves building scalable services.",
    "Data-driven security analyst with a focus on threat intelligence.",
    "Operations specialist with experience in cloud & automation.",
    "Former startup CTO, now focusing on mentoring and growth.",
    "Finance and compliance professional specializing in payments.",
    "DevOps believer who loves CI/CD and infrastructure as code."
]
DOMAINS = ["example.com","company.test","alias.local","corp.internal","workmail.test","mail.example"]

def make_email(first, last, domain):
    patterns = [
        f"{first}.{last}@{domain}",
        f"{first[0]}{last}@{domain}",
        f"{first}{last[0]}@{domain}",
        f"{first}{random.randint(1,99)}@{domain}"
    ]
    return random.choice(patterns).lower()

def make_link(name):
    slug = name.lower().replace(' ', '-')
    return f"https://www.linkedin.com/in/{slug}"

def generate_persona():
    first = random.choice(FIRST)
    last = random.choice(LAST)
    name = f"{first} {last}"
    title = random.choice(TITLES)
    company = random.choice(COMPANIES)
    domain = random.choice(DOMAINS)
    email = make_email(first, last, domain)
    persona = {
        "id": str(uuid.uuid4()),
        "name": name,
        "title": title,
        "company": company,
        "email": email,
        "bio": random.choice(BIOS),
        "linkedin": make_link(name),
        "github": f"https://github.com/{first.lower()}{last.lower()}",
        "created_at": int(time.time() * 1000)
    }
    return persona

def main():
    parser = argparse.ArgumentParser(description="Generate sample decoy personas")
    parser.add_argument("-n", "--number", type=int, default=20, help="Number of personas to create")
    parser.add_argument("--out", type=str, default=str(OUT_PATH), help="Output JSON file path")
    parser.add_argument("--load", action="store_true", help="POST to API load endpoint after writing")
    parser.add_argument("--api", type=str, default="http://localhost:4000", help="API base URL for --load")
    args = parser.parse_args()

    out_path = Path(args.out)
    personas = []
    for _ in range(args.number):
        personas.append(generate_persona())

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with out_path.open("w", encoding="utf-8") as fh:
        json.dump(personas, fh, indent=2, ensure_ascii=False)

    print(f"Generated {len(personas)} personas -> {out_path}")

    if args.load:
        api_url = urllib.parse.urljoin(args.api.rstrip('/') + '/', "api/agdp/load-sample")
        print(f"Attempting to POST to {api_url} ...")
        try:
            req = urllib.request.Request(api_url, method="POST")
            # empty body; endpoint will read file server-side
            with urllib.request.urlopen(req, timeout=8) as resp:
                resp_body = resp.read().decode('utf-8')
                print("API response:", resp_body)
        except urllib.error.URLError as e:
            print("Failed to call API:", e)

if __name__ == "__main__":
    main()
