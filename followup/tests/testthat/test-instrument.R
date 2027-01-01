test_that("replication and commission wording differ only as intended", {
  find_deck <- function(id) decks[[match(id, vapply(decks, function(x) x$id, character(1)))]]$questions
  low <- find_deck("party_2018_3")
  high <- find_deck("party_2018_7")
  expect_equal(sub("3 percent", "7 percent", low[[1]]$card), high[[1]]$card)
  expect_equal(low[-1], high[-1])
  expect_false(grepl("commission", high[[1]]$card))
  expect_match(find_deck("party_commission_0")[[1]]$card, "no income increase")
  expect_match(find_deck("month_commission_0")[[1]]$card, "stay the same")
  expect_match(find_deck("black_commission_3")[[1]]$card, "Both families")
  expect_equal(vapply(find_deck("veil")[1:3], function(x) x$id, character(1)), c("before", "guess", "after"))
  expect_match(find_deck("start_other_7")[[1]]$card, "50,000 a year.*55,000")
  expect_match(find_deck("start_own_7")[[1]]$card, "55,000 a year.*50,000")
})

test_that("the paid offers and ordered price lists match the proposal", {
  expect_equal(offers, c(300, 250, 200, 150, 100, 350, 400))
  expect_equal(sum(offers < 300), 4)
  expect_equal(prices, c(300, 270, 240, 210, 180, 150))
  expect_equal(xs, c(5, 4.5, 4, 3.5, 3, 2, 1))
  expect_equal(study_three[[1]]$questions[[8]]$options[1], "Option A — you get $3.00 and your partner gets $4.20")
  expect_equal(sum(vapply(study_three[[1]]$questions, function(q) q$order == "shuffle_rows", logical(1))), 7)
})

test_that("every preview option has an unambiguous data code", {
  dict <- read.csv("../../codebook/items.csv")
  expect_false(anyDuplicated(dict[c("arm", "id")]) > 0)
  expect_true(all(nzchar(dict$prompt)))
  expect_equal(lengths(strsplit(dict$codes, "|", fixed = TRUE)), lengths(strsplit(dict$options, "|", fixed = TRUE)))
  expect_equal(unique(dict$codes[dict$id == "support"]), "100|75|50|25|0")
  expect_equal(power_table()$mde[c(1, 2, 8)], c(6.14, 8.68, 10.02))
})
