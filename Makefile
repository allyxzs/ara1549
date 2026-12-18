.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1549 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1549 demo

grafico:
	./bin/ara1549 grafico > assets/grafico.svg

serve:
	./bin/ara1549 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1549 grafico > /tmp/ara1549-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1549-grafico-check.svg
	./bin/ara1549 demo > /dev/null
	./bin/ara1549 plan exemplo/eleicao.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
