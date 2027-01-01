question <- function(id, text, options, card = "", order = "fixed") {
  list(id = id, text = text, options = options, card = card, order = order)
}

deck <- function(id, module, label, n, eligible, questions) {
  list(id = id, module = module, label = label, n = n, eligible = eligible, questions = questions)
}

decline <- "Prefer not to say"
party <- c(
  "Strong Democrat", "Not very strong Democrat", "Independent leaning Democratic",
  "Independent or another party without a lean", "Independent leaning Republican",
  "Not very strong Republican", "Strong Republican", decline
)
screening <- list(
  question("us_adult", "Are you 18 or older and living in the United States?", c("Yes", "No")),
  question("party", "Which best describes how you usually think of yourself politically?", party),
  question("race", "Which best describes your race?", c(
    "White alone", "Black or African American alone", "Another race or more than one race", decline
  )),
  question("month", "In which month were you born?", c(month.name, decline)),
  question("news", "How often do you follow the news?", c(
    "Every day", "Several days a week", "About once a week", "Less often", "Never"
  )),
  question("local", "Which best describes where you live?", c("A city", "A suburb", "A small town", "A rural area"))
)

support <- c("Strongly support", "Somewhat support", "Neither support nor oppose", "Somewhat oppose", "Strongly oppose")
likelihood <- c("Very likely", "Somewhat likely", "Not very likely", "Not at all likely")
author <- question(
  "author", "Which party do you think is most likely behind this plan?",
  c("Democrats", "Republicans", "Neither", "Not sure")
)
credible <- question("credible", "How likely is it that these numbers are accurate?", likelihood)
recall <- c("0%", "3%", "5%", "7%", "Don't know")
plans <- c("Plan A", "Plan B")
joint_intro <- paste(
  "A nonpartisan commission released two plans today.",
  "Neither party proposed either plan or will get credit for it."
)
commission <- function(body) {
  paste(
    "Under a new plan released today by a nonpartisan commission,", body,
    "Neither party proposed the plan, and it will not be credited to either party."
  )
}

single_income <- function(group, gain, wording = "commission", start = "") {
  groups <- switch(group,
    party = c("the average {OWN} voter", "the average {OTHER} voter"),
    month = c("people born in {OWN_MONTH}", "people born in {OTHER_MONTH}"),
    race = c("the average {OWN_RACE} family", "the average {OTHER_RACE} family")
  )
  other <- if (gain == 0) "no income increase." else paste("a", gain, "percent income increase.")
  body <- if (group == "month") {
    rise <- if (gain == 0) "should stay the same." else paste("should rise", gain, "percent.")
    paste("the average income of", groups[1], "should rise 5 percent and the average income of", groups[2], rise)
  } else {
    paste(groups[1], "should expect a 5 percent income increase and", groups[2], "should expect", other)
  }
  if (group == "race") body <- paste(body, "Both families currently earn about the same.")
  card <- if (wording == "2018") paste("Under a new plan released today,", body) else commission(body)
  if (start != "") {
    own <- if (start == "own") "$55,000" else "$50,000"
    opp <- if (start == "own") "$50,000" else "$55,000"
    card <- paste(
      "Today, the average {OWN} voter earns", own, "a year and the average {OTHER} voter earns",
      paste0(opp, "."), card
    )
  }
  items <- list(
    question("support", "How do you feel about this new plan?", support, card),
    question("own_gain", paste0("Under this plan, how much would the income of ", groups[1], " rise?"), recall),
    question("other_gain", paste0("And the income of ", groups[2], "?"), recall),
    credible, author
  )
  if (start != "") {
    items <- c(items, list(question(
      "start_recall", "Before the plan, which voters earned more on average?",
      c("Democratic voters", "Republican voters", "They earned the same", "Don't know")
    )))
  }
  items
}

study_one <- list()
for (group in c("party", "month", "white", "black")) {
  for (wording in if (group == "party") c("2018", "commission") else "commission") {
    gains <- if (wording == "2018" || group %in% c("white", "black")) c(3, 7) else c(0, 3, 5, 7)
    for (gain in gains) {
      module <- if (group != "party") "1C" else if (gain %in% c(3, 7)) "1A" else "1B"
      n <- switch(group,
        party = 400,
        month = 300,
        white = 300,
        black = 150
      )
      eligible <- switch(group,
        party = "partisan",
        month = "adult",
        group
      )
      label <- switch(group,
        party = "Party",
        month = "Birth month",
        white = "White respondents",
        black = "Black respondents"
      )
      category <- if (group %in% c("white", "black")) "race" else group
      study_one[[length(study_one) + 1L]] <- deck(
        paste(group, wording, gain, sep = "_"), module, paste0(label, " · ", wording, " · ", gain, "%"), n, eligible,
        single_income(category, gain, wording)
      )
    }
  }
}

veil_card <- paste(
  joint_intro, "Under Plan A, average income rises by 5% for Group 1 and 6% for Group 2.",
  "Under Plan B, it rises by 4% for Group 1 and 3% for Group 2."
)
study_two <- list(deck("veil", "2A", "Before and after the reveal", 600, "partisan", list(
  question("before", "Which plan do you prefer?", plans, veil_card),
  question("guess", "Which party do you think Group 1 is?", c("Democrats", "Republicans", "Not sure")),
  question("after", "Knowing this, which plan do you prefer?", plans, paste(
    "Group 1 consists of {OWN} voters and Group 2 consists of {OTHER} voters.", veil_card
  )),
  question("veil_recall", "Which plan gave both groups a larger raise?", c(plans, "Neither", "Don't know")),
  credible
)))
for (start in c("own", "other")) {
  for (gain in c(3, 7)) {
    study_two[[length(study_two) + 1L]] <- deck(
      paste("start", start, gain, sep = "_"), "2B",
      paste0(if (start == "own") "Own" else "Other", " party starts ahead · ", gain, "%"),
      250, "partisan", single_income("party", gain, start = start)
    )
  }
}

income_options <- function(x) {
  c(
    "Plan A — {OWN} voters gain 5%, {OTHER} voters gain 7%",
    paste0("Plan B — {OWN} voters gain ", x, "%, {OTHER} voters gain 3%")
  )
}
income_check <- question(
  "income_recall", "Which plan gave {OTHER} voters a larger raise?", c(plans, "Neither", "Don't know")
)
fund <- paste(
  "The money comes from an existing highway fund. Taxes will stay the same.",
  "Money not sent to states cannot be spent on anything else."
)
roads <- c(
  "The Smith Plan sends $11 billion to {OWN_STATE} states and $12 billion to {OTHER_STATE} states.",
  "The Williams Plan sends $10 billion to {OWN_STATE} states and $9 billion to {OTHER_STATE} states."
)
fund_check <- question(
  "fund_recall", "Could any money left in the highway fund go toward other programs?",
  c("Yes", "No", "Don't know")
)
xs <- c(5, 4.5, 4, 3.5, 3, 2, 1)
study_two <- c(study_two, list(
  deck("income_joint", "2C", "Income plans together", 300, "partisan", list(
    question("income_choice", "Which plan do you support?", income_options(5), joint_intro, "reverse_random"),
    income_check, credible
  )),
  deck("highway_joint", "2D", "Highway plans together", 300, "partisan", list(
    question("highway_choice", "Which plan do you support?", roads, fund, "reverse_random"),
    fund_check, credible
  )),
  deck("smith", "2D", "Smith alone", 150, "partisan", list(
    question("support", "How do you feel about this new plan?", support, paste(roads[1], fund)),
    fund_check, credible
  )),
  deck("williams", "2D", "Williams alone", 150, "partisan", list(
    question("support", "How do you feel about this new plan?", support, paste(roads[2], fund)),
    fund_check, credible
  )),
  deck("income_list", "2E", "Income tradeoffs", 600, "partisan", c(
    lapply(seq_along(xs), function(i) {
      question(paste0("policy_", i), "Which plan do you prefer?", income_options(xs[i]), joint_intro)
    }),
    list(income_check, credible)
  ))
))

partners <- c(
  same_party = "Your partner identifies with or leans toward the {OWN} Party.",
  other_party = "Your partner identifies with or leans toward the {OTHER} Party.",
  same_month = "Your partner was born in one of the {OWN_MONTH}.",
  other_month = "Your partner was born in one of the {OTHER_MONTH}."
)
offers <- c(300, 250, 200, 150, 100, 350, 400)
prices <- c(300, 270, 240, 210, 180, 150)
money <- function(cents) sprintf("$%.2f", cents / 100)
bonus_rule <- paste(
  "A computer will randomly select one of your 13 decisions for payment. Each decision has the same chance.",
  "You are also the partner in another participant's decision and may earn a separate bonus from it.",
  "Your base pay stays the same."
)
study_three <- lapply(names(partners), function(type) {
  role <- partners[[type]]
  split_items <- lapply(seq_along(offers), function(i) {
    question(
      paste0("split_", i), "Do you accept this split?",
      c(
        paste("Accept — you get", money(offers[i]), "and your partner gets", money(600 - offers[i])),
        "Reject — you both get $0.00"
      ),
      paste(role, "A computer proposed this split of $6.", bonus_rule), "shuffle_rows"
    )
  })
  list_items <- lapply(seq_along(prices), function(i) {
    question(
      paste0("bonus_", i), "Which split do you prefer?",
      c(
        "Option A — you get $3.00 and your partner gets $4.20",
        paste("Option B — you get", money(prices[i]), "and your partner gets $1.80")
      ),
      paste(role, "You have the same partner as before.", bonus_rule)
    )
  })
  deck(type, "3", gsub("_", " ", type), 250, "partisan_month", c(
    split_items, list_items, list(
      question(
        "reject_recall", "If you rejected a computer offer, what would each of you get from that offer?",
        c("Both get $0", "Only I get $0", "Only my partner gets $0", "Don't know")
      ),
      question("bonus_credible", "How likely is it that the selected decision will actually be paid?", likelihood)
    )
  ))
})
decks <- c(study_one, study_two, study_three)
