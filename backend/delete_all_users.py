#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mall.settings')
django.setup()

from backend.comptes.models import Utilisateur

# Supprimer TOUS les utilisateurs
count, _ = Utilisateur.objects.all().delete()
print(f"✅ {count} utilisateurs supprimés de la base de données")
print("🗑️ Base de données vide!")
