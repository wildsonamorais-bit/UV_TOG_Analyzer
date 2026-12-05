UV–TOG Analyzer Web

1. Abra index.html no navegador ou publique os três arquivos no GitHub Pages.
2. Em "Dados", importe os TXT do GENESYS.
3. Após a importação, informe a concentração em ppm de cada amostra de calibração.
4. Em "Pré-processamento", selecione faixa e método.
5. Opcionalmente execute PCA.
6. Em "PLS", selecione validação e gere o modelo.
7. Salve o modelo em JSON.
8. Em "Prever TOG", importe novas amostras desconhecidas e use o modelo para prever.
9. Exporte resultados em CSV.

Observação: a implementação de derivada Savitzky-Golay usa uma aproximação derivativa simples nesta versão web.
Para publicação científica, valide o pipeline contra um software de referência e use validação externa sempre que possível.

V2 (experimental): ppm parsed from filenames; P series routed to prediction; grouped CV by series; fold-specific preprocessing; corrected VIP; additional preprocessing and two-PC diagnostics; external agreement metrics and PNG export. Savitzky-Golay uses five points and quadratic polynomial, derivatives per spectral index, not nm. PNG native canvas resolution only. No nested CV, no automatic pipeline optimization, no publication-grade vector export yet. Reference ppm may be nominal concentration rather than independently measured TOG. Validate against reference software and actual GENESYS files before scientific use.
