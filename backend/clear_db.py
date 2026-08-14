#!/usr/bin/env python
# Script to clear database
import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mall.settings')

import django
django.setup()

from backend.comptes.models import Utilisateur

# Delete all users
count = Utilisateur.objects.all().count()
Utilisateur.objects.all().delete()
print(f"✅ {count} utilisateurs supprimés de la base de données")
print("🗑️ Base de données vide!")
