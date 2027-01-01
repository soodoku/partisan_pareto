source("../../config/instrument.R")
source("../../R/design.R")

roster_for <- function(study) {
  quotas <- quota_table[quota_table$study == study, ]
  blocks <- rep(quotas$block, quotas$n)
  data.frame(id = sprintf("example%04d", seq_along(blocks)), block = blocks)
}
