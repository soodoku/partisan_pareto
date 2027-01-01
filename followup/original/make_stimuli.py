"""Render the proposed stimulus cards in the style of the 2018 UC Merced module.

Each card reuses the photograph from the corresponding 2018 image so that new
arms differ from the fielded ones only in their text.
"""

import base64
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
MATERIALS = ROOT.parent / "data/materials"
OUT = ROOT / "stimuli"

INCOME_PHOTO = MATERIALS / "income/Screenshot 2018-09-07 15.51.32.png"
HIGHWAY_PHOTO = MATERIALS / "highway/Blue.png"
INCOME_HEAD = "The Politics of the Economic Plan: Who Gets What?"
HIGHWAY_HEAD = "Congressional Highway Funding Proposals: Where's the Money Going?"
COMMISSION = (
    "Under a new plan released today by a nonpartisan commission, {body} "
    "Neither party proposed the plan, and it will not be credited to either party."
)
ODD = "people born in odd-numbered months (Jan., Mar., May, July, Sept., Nov.)"
EVEN = "people born in even-numbered months (Feb., Apr., June, Aug., Oct., Dec.)"

CARDS = {
    "s1_party_2018_7": (
        INCOME_PHOTO,
        INCOME_HEAD,
        "Under a new plan released today, the average Democratic voter should "
        "expect a 5 percent income increase and the average Republican voter "
        "should expect a 7 percent income increase.",
    ),
    "s1_party_none_7": (
        INCOME_PHOTO,
        INCOME_HEAD,
        COMMISSION.format(
            body="the average Democratic voter should expect a 5 percent income "
            "increase and the average Republican voter should expect a 7 percent "
            "income increase."
        ),
    ),
    "s1_party_none_0": (
        INCOME_PHOTO,
        INCOME_HEAD,
        COMMISSION.format(
            body="the average Democratic voter should expect a 5 percent income "
            "increase and the average Republican voter should expect no income "
            "increase."
        ),
    ),
    "s1_month_none_7": (
        INCOME_PHOTO,
        INCOME_HEAD,
        COMMISSION.format(
            body=f"the average income of {ODD} should rise 5 percent and the "
            f"average income of {EVEN} should rise 7 percent."
        ),
    ),
    "s1_race_none_7": (
        INCOME_PHOTO,
        INCOME_HEAD,
        COMMISSION.format(
            body="the average White family should expect a 5 percent income "
            "increase and the average Black family should expect a 7 percent "
            "income increase. Both families currently earn about the same."
        ),
    ),
    "s2_start_oppahead_7": (
        INCOME_PHOTO,
        INCOME_HEAD,
        "Today, the average Republican voter earns more than the average "
        "Democratic voter. "
        + COMMISSION.format(
            body="the average Democratic voter should expect a 5 percent income "
            "increase and the average Republican voter should expect a 7 percent "
            "income increase."
        ),
    ),
    "s2_veil_step1": (
        INCOME_PHOTO,
        "Two Economic Plans: Who Gets What?",
        "Plan A: the average voter in Group 1 gets a 5 percent income increase; "
        "the average voter in Group 2 gets 6 percent. Plan B: Group 1 gets "
        "4 percent; Group 2 gets 3 percent. Neither party proposed either plan.",
    ),
    "s2_joint_income": (
        INCOME_PHOTO,
        "Two Economic Plans: Who Gets What?",
        "Plan A: the average Democratic voter gets a 5 percent income increase "
        "and the average Republican voter gets 7 percent. Plan B: Democratic "
        "voters get 5 percent and Republican voters get 3 percent. Neither party "
        "proposed either plan.",
    ),
    "s2_highway_fixed": (
        HIGHWAY_PHOTO,
        HIGHWAY_HEAD,
        "The Smith Plan sends $11 Billion to Blue States and $12 Billion to Red "
        "States. The Williams Plan sends $10 Billion to Blue States and $9 Billion "
        "to Red States. Both are paid from an existing highway fund: neither "
        "changes taxes, and money not sent to states cannot be spent on anything "
        "else.",
    ),
}

TEMPLATE = """<!doctype html><html><head><meta charset="utf-8"><style>
body {{ margin: 0; background: #fff; }}
.card {{ width: 950px; border: 1px solid #ddd; font-family: Helvetica, Arial; }}
img {{ display: block; width: 950px; }}
.text {{ padding: 14px 18px 20px; }}
h1 {{ font: 400 36px/1.3 Georgia, serif; margin: 6px 0 12px; color: #111; }}
p {{ font-size: 23px; line-height: 1.45; margin: 0 0 22px; color: #111; }}
.src {{ color: #888; font-size: 22px; letter-spacing: .02em; }}
</style></head><body><div class="card"><img src="data:image/png;base64,{photo}">
<div class="text"><h1>{head}</h1><p>{body}</p><div class="src">TONIGHTAT11.TV</div>
</div></div></body></html>"""


def photo(path):
    image = Image.open(path).convert("RGB").crop((10, 10, 960, 425))
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    return base64.b64encode(buffer.getvalue()).decode()


def main():
    OUT.mkdir(exist_ok=True)
    photos = {}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 952, "height": 900})
        for name, (source, head, body) in CARDS.items():
            photos.setdefault(source, photo(source))
            page.set_content(
                TEMPLATE.format(photo=photos[source], head=head, body=body)
            )
            page.locator(".card").screenshot(path=OUT / f"{name}.png")
        browser.close()


if __name__ == "__main__":
    main()
