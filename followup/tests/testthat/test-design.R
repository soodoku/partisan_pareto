test_that("the arm counts use shared cells once", {
  expect_equal(as.numeric(tapply(quota_table$n, quota_table$study, sum)), c(4500, 3100, 1000))
  expect_equal(length(unique(quota_table$arm)), 28)
  expect_equal(as.numeric(tapply(quota_table$n, quota_table$module, sum)), c(
    1600, 800, 2100, 600, 1000, 300, 600, 600, 1000
  ))
  s1 <- assign_study(roster_for(1), 1, 734)
  expect_true(all(grepl("_partisan$", s1$block[startsWith(s1$arm, "party")])))
  expect_true(all(startsWith(s1$block[startsWith(s1$arm, "white")], "white")))
  expect_true(all(startsWith(s1$block[startsWith(s1$arm, "black")], "black")))
  expect_equal(sum(s1$arm == "month_commission_7" & endsWith(s1$block, "partisan")), 240)
  expect_equal(sum(s1$arm == "party_2018_3"), 400)
})

test_that("assignment is stable under sorting and respects balanced order", {
  ids <- roster_for(2)
  assignment <- assign_study(ids, 2, 21)
  expect_equal(assignment$arm, assign_study(ids[rev(seq_len(nrow(ids))), ], 2, 21)$arm)
  expect_false(identical(assignment$arm, assign_study(ids, 2, 22)$arm))
  expect_equal(as.integer(table(assignment$first)), rep(150, 4))
  expect_equal(sum(is.na(assignment$first)), 2500)
  expect_error(assign_study(ids[-1, ], 2, 21), "block counts")
  ids$id[2] <- ids$id[1]
  expect_error(assign_study(ids, 2, 21))
})

test_that("every recipient gets one decision and matches the advertised arm", {
  paid <- assign_study(roster_for(3), 3, 121)
  expect_equal(sort(paid$partner_id), paid$id)
  expect_false(any(paid$id == paid$partner_id))
  partner <- paid$block[match(paid$partner_id, paid$id)]
  same <- startsWith(paid$arm, "same")
  by_party <- endsWith(paid$arm, "party")
  expect_equal((substr(partner, 1, 1) == substr(paid$block, 1, 1))[by_party], same[by_party])
  expect_equal((substring(partner, 3) == substring(paid$block, 3))[!by_party], same[!by_party])
  expect_equal(as.numeric(table(paid$arm)), rep(250, 4))
  expect_setequal(paid$binding, c(paste0("split_", 1:7), paste0("bonus_", 1:6)))
  expect_true(all(vapply(strsplit(paid$split_order, ","), function(x) {
    identical(sort(as.integer(x)), 1:7)
  }, logical(1))))
})
