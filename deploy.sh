#!/bin/bash

# Script de déploiement
# Utilisation: ./deploy.sh [local|production]

MODE=${1:-production}

if [ "$MODE" = "local" ]; then
    echo "🚀 Démarrage du serveur de développement local..."
    echo "ℹ️  Utilisation du serveur PHP intégré (sans router)"
    php -S 127.0.0.1:5500
    
elif [ "$MODE" = "production" ]; then
    echo "📦 Préparation pour le déploiement en production..."
    
    # Vérifier que .htaccess existe
    if [ ! -f ".htaccess" ]; then
        echo "❌ Fichier .htaccess manquant !"
        exit 1
    fi
    
    echo "✅ Fichier .htaccess présent"
    echo "✅ Fichiers prêts pour le déploiement FTP"
    echo ""
    echo "📋 Instructions de déploiement :"
    echo "1. Uploadez tous les fichiers sauf router.php (optionnel)"
    echo "2. Le fichier .htaccess gérera le routing sur Apache"
    echo "3. Vos fichiers JS/CSS seront servis directement par le serveur"
    
else
    echo "Usage: $0 [local|production]"
    echo "  local      - Lance le serveur de développement"
    echo "  production - Prépare les fichiers pour le déploiement"
fi
