
.PHONY: install run run-api run-web test test-api test-web build lint clean

# Dependencies
install:
	pnpm install

# Development
run:
	pnpm --parallel --filter appointments-api --filter appointments-web dev

run-appointments-api:
	pnpm --filter appointments-api dev

run-appointments-web:
	pnpm --filter appointments-web dev

# Tests
test:
	pnpm --filter appointments-api test
#	pnpm --filter appointments-web test

test-appointments-api:
	pnpm --filter appointments-api test

# test-appointments-web:
# 	pnpm --filter appointments-web test

# Build
build:
	pnpm --filter appointments-api build
	pnpm --filter appointments-web build

# Code quality
lint:
	pnpm --filter appointments-api lint
	pnpm --filter appointments-web lint

# Cleanup
clean:
	rm -rf appointments-api/dist appointments-web/dist
