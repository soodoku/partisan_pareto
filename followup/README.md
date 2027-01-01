# Pareto Partisan follow-up

Would voters give up part of their own side’s raise to reduce the other side’s raise? [Read the working proposal](ms/main.pdf), [review the questionnaire](questionnaire/questionnaire.md), or [try the interactive survey](https://gsood.com/partisan_pareto/followup/). A [local copy](web/index.html) works offline. The preview lets reviewers choose a version. It saves no answers, assigns no real partners and makes no payments. The [November proposal](original/proposal.pdf) and its source files remain unchanged. Its archived image script assumes the original proposal location one level below the repository root.

## Proposed recruitment and assignment

Recruit three separate samples of US adults. Count leaners with their party. Screen once and prevent repeat participation across studies. These are proposed assignment targets. The quota shares are planning choices to make comparisons feasible, not population estimates. Confirm feasibility and allowances for incomplete responses with the vendor before fieldwork.

| Study | Assigned | Who sees what |
|---|---:|---|
| 1 | 4,500 | One of 14 income cards. The commission cards at 3% and 7% serve both 1A and 1B. |
| 2 | 3,100 | Partisans see one of five modules. Four starting-income combinations and three highway versions bring the total to ten cells. |
| 3 | 1,000 | Partisans see one of four partner descriptions for all 13 bonus decisions. |

[Exact counts](tabs/quotas.csv) specify how many places to fill in each block, a group of respondents eligible for the same assignments. Require a disclosed birth month for Studies 1 and 3. In Study 1, block by partisan status and race. Use White alone, Black alone and remaining respondents, including those who decline race. Only the first two groups can receive a matching race card. Party and month cells each use a 60/20/20 race mix. Month and race cells reserve 80% for partisans. Compare the party and month arms among partisans, and race arms within each respondent race. Never infer a party from an unanswered item.

In Study 2 balance which plan appears first in 2C and joint 2D. Collect the 2A guess before revealing the labels. In Study 3 recruit 250 people per party by birth-month parity combination. Randomize the seven computer offers. Keep both price lists in descending order and all scales in their stated order.

Use [assign_study()](R/design.R) with a complete, screened roster containing unique pseudonymous `id` and `block` strings, the study number and a recorded private seed. It randomly distributes the planned slots within each block. Save the returned assignment file privately before invitations. Do not rerun assignment after dropout. Each Study 3 participant is the decision maker once and receives another participant’s decision once. Keep partners and the uniform draw of one binding decision secret. Budget up to $7,200 in bonuses plus base pay and fees. Resolve skipped decisions and partner withdrawals before recruiting anyone for money.

## Coding and analysis

[Item codes](codebook/items.csv) map each arm and question ID to the prompt, options and codes in corresponding pipe-separated order. Store the stable code and displayed order separately. Support runs from 100 for strongly support to 0 for strongly oppose. Other codes start at 1 in questionnaire order, even if options appear in reverse. Keep explicit uncertainty and refusal as labeled responses. For numeric analyses use missing values for nonanswers and retain an item status of `answered`, `declined`, `skipped`, `not_shown` or `breakoff`. Neither zero support nor a rejected offer is missing.

Report missingness by assignment. Keep respondents regardless of recall or credibility. Preserve every price-list row including reversals. For 3A average rejection on splits 2–5, the four offers giving the partner more. Bound incomplete scores by coding unanswered offers both ways. [Power calculations](tabs/power.csv) use independent participants, 80% power and two-sided 5% tests per comparison. See the working proposal for equivalence, multiple testing and interpretation.

## Rebuild

From this folder, use R with jsonlite, withr, testthat and lintr. The paper uses XeLaTeX and latexmk. Run `make check` to regenerate the review files, test assignments and wording, lint R and compile the paper. Run `make build` for just the questionnaire, codebook, quota and power tables, and browser data. Edit [the R instrument](config/instrument.R) for question changes. The 2018 analysis at the repository root runs independently.

For the mobile review test, run `node tests/web.cjs` with playwright-core and its Chromium browser installed. It walks through all 28 versions, checks screening and the party reveal, and fails on external requests. Set `SITE=https://gsood.com/partisan_pareto/followup/` to test the published copy. The site serves the contents of `web/` from `gh-pages:followup/`. Updates to the questionnaire on main require a fresh copy there.
