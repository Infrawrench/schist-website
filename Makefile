.PHONY: build dev deploy
build:
	bun run build
dev: build
	bun run wrangler dev
deploy: build
	bun run wrangler deploy
