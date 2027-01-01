source("config/instrument.R")
source("R/design.R")

write.csv(quota_table, "tabs/quotas.csv", row.names = FALSE)
write.csv(power_table(), "tabs/power.csv", row.names = FALSE)

as_js <- function(items) jsonlite::toJSON(items, auto_unbox = TRUE, pretty = TRUE)
writeLines(c(
  paste0("const screening = ", as_js(screening), ";"),
  paste0("const decks = ", as_js(decks), ";")
), "web/decks.js")

dictionary <- function(arm, items) {
  do.call(rbind, lapply(items, function(q) {
    codes <- seq_along(q$options)
    if (q$id == "support") codes <- c(100, 75, 50, 25, 0)
    data.frame(
      arm,
      id = q$id, prompt = q$text, order = q$order,
      codes = paste(codes, collapse = "|"), options = paste(q$options, collapse = "|"),
      card = q$card
    )
  }))
}
all_items <- c(list(dictionary("screen", screening)), lapply(decks, function(d) dictionary(d$id, d$questions)))
write.csv(do.call(rbind, all_items), "codebook/items.csv", row.names = FALSE)

# Print one profile through each module so reviewers can read ordinary prose.
example <- c(
  OWN = "Democratic", OTHER = "Republican",
  OWN_RACE = "White", OTHER_RACE = "Black",
  OWN_MONTH = "odd-numbered months (Jan., Mar., May, July, Sept., Nov.)",
  OTHER_MONTH = "even-numbered months (Feb., Apr., June, Aug., Oct., Dec.)",
  OWN_STATE = "blue", OTHER_STATE = "red"
)
format_example <- function(lines) {
  for (key in names(example)) {
    lines <- gsub(paste0("{", key, "}"), example[[key]], lines, fixed = TRUE)
  }
  lines
}
items <- function(arm) decks[[match(arm, vapply(decks, function(d) d$id, character(1)))]]$questions
display <- function(q, card = TRUE) {
  c(
    if (card && nzchar(q$card)) c(paste(">", q$card), ""),
    paste0("**", q$text, "**"), "",
    paste(q$options, collapse = " · "), ""
  )
}
show_all <- function(questions) unlist(lapply(questions, display), use.names = FALSE)
rows <- function(questions, heading) {
  c(heading, "|---|---|", vapply(questions, function(q) {
    paste0("| ", paste(q$options, collapse = " | "), " |")
  }, character(1)), "")
}
instrument <- c(
  "# Policy choices", "",
  "Review copy. Each person sees one assigned version of **one study**. Italics mark reviewer notes.",
  "Examples use a White Democrat born in January. Reverse the relevant labels for other respondents.", "",
  "## Before assignment", "",
  "*Obtain consent first. Recruit separate US adult samples. Stop if the first answer is anything but Yes.*", "",
  show_all(screening),
  paste(
    "*Count leaners with their party. Study 1 requires a birth month. Study 2 requires a party.",
    "Study 3 requires both. Only single-race White or Black respondents can receive a race card.*"
  ), "",
  "## Study 1 · One income plan", "",
  "*Show one card. The examples below share the same follow-up questions.*", "",
  "### Party", "",
  "*Original wording. The other party gains 3% or 7%.*", "",
  paste(">", items("party_2018_7")[[1]]$card), "",
  "*Commission wording. The other party gains 0%, 3%, 5% or 7%. Reuse the 3% and 7% arms for 1A.*",
  "", paste(">", items("party_commission_7")[[1]]$card), "",
  "### Birth month", "",
  "*The other group gains 0%, 3%, 5% or 7%.*", "",
  paste(">", items("month_commission_7")[[1]]$card), "",
  "### Race", "",
  "*The other group gains 3% or 7%.*", "",
  paste(">", items("white_commission_7")[[1]]$card), "",
  "### After the card", "",
  "*Ask for support with the card visible. Hide it before recall. Use the two groups on the assigned card.*", "",
  display(items("party_2018_3")[[1]], FALSE), show_all(items("party_2018_3")[-1]),
  "## Study 2 · One of five modules", "",
  "### 2A · Before and after the reveal", "",
  "*Record the guess before showing the party labels. Lock previous answers.*", "",
  show_all(items("veil")),
  "### 2B · Starting incomes", "",
  "*Randomize which group starts at $55,000 and whether the other party gains 3% or 7%.*", "",
  paste(">", items("start_own_7")[[1]]$card), "",
  "*Repeat the five Study 1 questions, then ask the following.*", "",
  display(items("start_own_7")[[6]]),
  "### 2C · Both income plans", "",
  "*Randomize which plan appears first.*", "",
  show_all(items("income_joint")),
  "### 2D · Highway spending", "",
  "*Half see both plans in random order. The rest see Smith alone or Williams alone and rate it on the Study 1 scale.*",
  "", show_all(items("highway_joint")),
  "### 2E · Income tradeoffs", "",
  paste(">", joint_intro), "",
  "**Which plan do you prefer?**", "",
  "*One choice per row, in this order.*", "",
  rows(items("income_list")[1:7], "| First option | Second option |"),
  show_all(items("income_list")[8:9]),
  "### Debrief for Studies 1 and 2", "",
  "The plans described in this survey are hypothetical and were written by researchers.", "",
  "## Study 3 · Bonus decisions", "",
  paste(
    "*Proposed paid study only. The preview has no real partner or payments.",
    "One partner throughout. Randomly assign the same party, other party, same month group or other month group.",
    "Disclose only the assigned characteristic.*"
  ), "",
  partners[["other_party"]], bonus_rule, "",
  "### 3A · Computer offers", "",
  "A computer proposed this split of $6. **Do you accept this split?**", "",
  "*Show these seven offers in random order.*", "",
  rows(items("other_party")[1:7], "| Accept | Reject |"),
  "### 3B · Bonus tradeoffs", "",
  "You have the same partner as before. **Which split do you prefer?**", "",
  "*One choice per row, in this order.*", "",
  rows(items("other_party")[8:13], "| First option | Second option |"),
  show_all(items("other_party")[14:15])
)
writeLines(trimws(format_example(head(instrument, -1)), which = "right"), "questionnaire/questionnaire.md")
