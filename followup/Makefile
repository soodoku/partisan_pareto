.PHONY: build check test lint paper

build:
	Rscript --vanilla scripts/build.R

test: build
	Rscript --vanilla -e 'testthat::test_dir("tests/testthat", stop_on_failure = TRUE, reporter = "summary")'

lint:
	Rscript --vanilla -e 'l <- unlist(lapply(c("R", "config", "scripts", "tests"), lintr::lint_dir), recursive = FALSE); print(l); quit(status = as.integer(length(l) > 0))'

paper:
	cd ms && Rscript --vanilla numbers.R && latexmk -xelatex -interaction=nonstopmode -halt-on-error main.tex

check: test lint paper
