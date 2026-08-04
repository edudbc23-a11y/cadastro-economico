#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
echo "Instalando e conferindo dependências..."
npm install
echo "Iniciando o protótipo em http://localhost:4200"
npm start
