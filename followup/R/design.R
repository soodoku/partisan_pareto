# Quotas are assigned places. Attrition never triggers reassignment to the same arm.
cell_quotas <- function(d) {
  study <- as.integer(substr(d$module, 1, 1))
  if (study == 1) {
    race <- switch(d$eligible,
      white = c(1, 0, 0),
      black = c(0, 1, 0),
      c(.6, .2, .2)
    )
    pid <- if (d$eligible == "partisan") c(1, 0) else c(.8, .2)
    strata <- c("white", "black", "remaining")
    block <- c(paste0(strata, "_partisan"), paste0(strata, "_other"))
    n <- round(d$n * as.vector(outer(race, pid)))
  } else if (study == 2) {
    block <- "partisan"
    n <- d$n
  } else {
    # Each partner type needs equal counts on either side of the matching variable.
    block <- c("D_odd", "D_even", "R_odd", "R_even")
    n <- if (startsWith(d$id, "same")) c(63, 62, 62, 63) else c(62, 63, 63, 62)
  }
  stopifnot(sum(n) == d$n)
  data.frame(study, module = d$module, arm = d$id, block, n)[n > 0, ]
}

quota_table <- do.call(rbind, lapply(decks, cell_quotas))

# One circular permutation prevents self-matches. For cross-group assignments,
# match the two sides separately so every participant is also a recipient once.
pair_partners <- function(arm, block) {
  result <- integer(length(arm))
  for (type in names(partners)) {
    rows <- which(arm == type)
    key <- if (endsWith(type, "party")) substr(block, 1, 1) else substring(block, 3)
    groups <- split(rows, key[rows])
    stopifnot(length(groups) == 2, all(lengths(groups) == 125))
    for (i in 1:2) {
      a <- sample(groups[[i]])
      result[a] <- if (startsWith(type, "same")) c(a[-1], a[1]) else sample(groups[[3 - i]])
    }
  }
  stopifnot(all(sort(result) == seq_along(arm)), all(result != seq_along(arm)))
  result
}

# Pass a screened roster of unique, pseudonymous IDs and block labels as in tabs/quotas.csv.
assign_study <- function(roster, study, seed) {
  stopifnot(
    length(study) == 1, study %in% 1:3,
    is.character(roster$id), is.character(roster$block), !anyNA(roster$id), !anyNA(roster$block),
    all(nzchar(trimws(roster$id))), !anyDuplicated(roster$id)
  )
  slots <- quota_table[quota_table$study == study, ]
  slots <- slots[rep(seq_len(nrow(slots)), slots$n), ]
  if (!identical(sort(roster$block), sort(slots$block))) stop("Roster does not match the block counts.")
  roster <- roster[order(roster$id, method = "radix"), c("id", "block")]
  withr::with_seed(seed, {
    roster$arm <- NA_character_
    for (stratum in unique(slots$block)) {
      roster$arm[roster$block == stratum] <- sample(slots$arm[slots$block == stratum])
    }
    if (study == 2) {
      roster$first <- NA_character_
      for (arm in c("income_joint", "highway_joint")) {
        labels <- if (arm == "income_joint") c("A", "B") else c("Smith", "Williams")
        roster$first[roster$arm == arm] <- sample(rep(labels, each = 150))
      }
    }
    if (study == 3) {
      roster$partner_id <- roster$id[pair_partners(roster$arm, roster$block)]
      roster$split_order <- replicate(nrow(roster), paste(sample(seq_along(offers)), collapse = ","))
      decisions <- c(paste0("split_", seq_along(offers)), paste0("bonus_", seq_along(prices)))
      roster$binding <- sample(decisions, nrow(roster), replace = TRUE)
    }
    roster
  })
}

power_table <- function() {
  n <- c(400, 400, 300, 240, 150, 250, 250, 250, 250)
  arms <- c(2, 4, 2, 2, 2, 4, 2, 2, 4)
  sd <- c(rep(31, 6), 31, 40, 40)
  se <- sd * sqrt(arms / n)
  data.frame(
    contrast = c(
      "1A support change", "1A difference in changes", "1C month all / White",
      "1C month partisans", "1C Black", "2B interaction", "2B within starting rank",
      "3A party", "3A party minus month"
    ),
    n_per_arm = n, arms, sd, se = round(se, 3),
    mde = round((qnorm(.975) + qnorm(.8)) * se, 2),
    units = c(rep("support points", 7), rep("percentage points", 2))
  )
}
