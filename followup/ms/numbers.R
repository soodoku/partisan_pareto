# Equal allocation and independent arm means. For a difference of two
# differences each of the four means contributes once to the variance.
detect <- function(n, arms = 2, sd = 31) {
  (qnorm(0.975) + qnorm(0.80)) * sd * sqrt(arms / n)
}

# When the true contrast is zero, both CI endpoints must clear the margins.
radius <- 10 / (31 * sqrt(4 / 400)) - qnorm(0.95)
power <- max(0, pnorm(radius) - pnorm(-radius))
values <- c(
  PartyMDE = detect(400), CreditMDE = detect(400, 4),
  MonthMDE = detect(300), MonthPartisanMDE = detect(240), RaceMDE = detect(150),
  StartMDE = detect(250, 4), StartWithinMDE = detect(250),
  MoneyMDE = detect(250, sd = 40), MoneyInteractionMDE = detect(250, 4, 40)
)
writeLines(c(
  sprintf("\\newcommand{\\%s}{%.1f}", names(values), values),
  sprintf("\\newcommand{\\EquivPower}{%.0f}", 100 * power)
), "numbers.tex")

# The allocation code builds the planning table independently.
plan <- read.csv("../tabs/power.csv")
stopifnot(
  identical(plan$contrast, c(
    "1A support change", "1A difference in changes", "1C month all / White",
    "1C month partisans", "1C Black", "2B interaction", "2B within starting rank",
    "3A party", "3A party minus month"
  )),
  all(round(values, 2) == plan$mde)
)
