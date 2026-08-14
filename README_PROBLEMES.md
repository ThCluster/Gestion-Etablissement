# Roadmap de vérification par application

Ce fichier sert de plan de contrôle pour valider le projet application par application, en vérifiant les liens entre elles avant de passer à la suite.

## 1. Ordre logique du projet

Le bon ordre de validation est le suivant :

1. comptes
2. ecole
3. register
4. grades
5. attendances
6. finance
7. rapport
8. frontend

C’est l’ordre recommandé parce que chaque application dépend de la précédente pour construire des données cohérentes.

---

## 2. Chaîne de dépendances

### comptes -> ecole
- Les utilisateurs ont un rôle : admin, enseignant, eleve, parent.
- Les enseignants et responsables doivent exister dans la table comptes avant d’être liés à une classe.
- Vérification : un enseignant ne peut pas être affecté à une classe s’il n’existe pas dans comptes.

### ecole -> register
- Une classe appartient à une filière.
- Une inscription lie un utilisateur à une classe pour une année scolaire.
- Vérification : un élève ne peut être inscrit que dans une classe existante.

### register -> grades
- Un élève inscrit dans une classe doit pouvoir recevoir des notes dans les matières de cette classe.
- Vérification : une note ne doit pas être créée pour un élève non inscrit ou pour une matière inexistante.

### register + grades -> attendances
- Une absence est liée à un utilisateur et une classe.
- Vérification : l’utilisateur doit bien appartenir à la classe concernée.

### register + grades + attendances -> finance
- Un paiement est relié à un utilisateur.
- Vérification : le paiement d’un élève doit correspondre à une personne réellement présente dans le système.

### toutes les apps -> rapport
- Le rapport centralise les informations issues de comptes, ecole, register, grades, attendances, finance.
- Vérification : un bulletin ou un reçu ne doit être généré que si les données liées existent réellement.

---

## 3. Vérification par application

### App 1 : comptes
Objectif : vérifier l’authentification et les rôles.

À vérifier :
- création d’un admin
- création d’un enseignant
- création d’un élève
- création d’un parent
- relation parent -> enfants
- matricule unique
- rôle valide

Contrôle de passage :
- si un utilisateur n’est pas correctement créé, on bloque toute suite.

Prochaine étape : ecole

---

### App 2 : ecole
Objectif : vérifier la structure scolaire.

À vérifier :
- création d’une filière
- création d’une classe liée à une filière
- niveau et capacité de classe
- enseignant responsable valide

Contrôle de passage :
- une classe sans filière doit être refusée
- un enseignant responsable non existant doit être rejeté

Prochaine étape : register

---

### App 3 : register
Objectif : vérifier l’inscription des élèves.

À vérifier :
- inscription d’un élève dans une classe
- année scolaire cohérente
- élève existant
- classe existante
- pas de doublon d’inscription pour la même personne et la même année

Contrôle de passage :
- si un élève n’est pas inscrit, il ne peut pas avoir de notes, d’absences ni de paiements cohérents.

Prochaine étape : grades et attendances

---

### App 4 : grades
Objectif : vérifier les résultats scolaires.

À vérifier :
- matière liée à une classe
- enseignant de matière existant
- note attribuée à un utilisateur inscrit
- note dans la plage autorisée
- coefficient et code matière valides

Contrôle de passage :
- une note ne doit pas exister sans matière, sans classe ou sans élève inscrit.

Prochaine étape : rapport

---

### App 5 : attendances
Objectif : vérifier les présences et absences.

À vérifier :
- absence ou présence reliée à un utilisateur
- classe correspondante
- date valide
- aucun doublon pour une même personne, date et classe

Contrôle de passage :
- l’absence doit être reconnue dans une classe où l’élève est inscrit.

Prochaine étape : rapport

---

### App 6 : finance
Objectif : vérifier les paiements et reçus.

À vérifier :
- paiement relié à un utilisateur existant
- montant positif
- type de paiement valide
- statut du paiement cohérent
- reçu unique lié à un paiement

Contrôle de passage :
- un paiement sans utilisateur ou sans référence fiable ne doit pas être validé.

Prochaine étape : rapport

---

### App 7 : rapport
Objectif : vérifier la génération des documents de synthèse.

À vérifier :
- bulletin d’un élève inscrit
- certificat lié à un utilisateur existant
- reçu lié à un paiement valide
- données consolidées depuis notes, absences et paiements
- export PDF ou fichier généré sans données incomplètes

Contrôle final :
- un rapport ne doit jamais être généré à partir de données inexistantes ou incohérentes.

---

## 4. Checklist de validation globale

Avant de considérer qu’une application est OK, il faut vérifier :

- [ ] l’application se charge sans erreur
- [ ] les modèles sont bien liés aux bonnes tables
- [ ] les clés étrangères pointent vers des objets existants
- [ ] les données ne sont pas incohérentes
- [ ] les validations métier sont présentes
- [ ] les tests de base fonctionnent
- [ ] l’application est prête pour la suivante dans la chaîne

---

## 5. Méthode de vérification conseillé

Pour chaque application, appliquer cette logique :

1. créer les données minimales
2. vérifier la création
3. vérifier la relation avec l’app précédente
4. tester le cas limite
5. tester le cas invalide
6. passer à l’app suivante uniquement si tout est OK

Exemple :

- comptes → créer un élève
- ecole → créer une classe
- register → inscrire cet élève dans cette classe
- grades → donner une note à cet élève
- attendances → marquer une absence
- finance → créer un paiement
- rapport → générer un bulletin

---

## 6. Vérification “en chaîne” à retenir

La règle simple est :

- une app ne doit pas être validée seule sans regarder son lien avec la précédente
- une app ne doit pas être utilisée par une autre si elle n’est pas testée et stable

Donc la vraie logique de validation est :

comptes → ecole → register → grades/attendances → finance → rapport

---

## 7. Commandes utiles

Pour valider par étapes :

```bash
cd backend
python manage.py check
python manage.py makemigrations
python manage.py migrate
python manage.py test comptes
python manage.py test ecole
python manage.py test register
python manage.py test grades
python manage.py test attendances
python manage.py test finance
python manage.py test rapport
```

Et à la fin :

```bash
python manage.py test
```

---

## 8. Objectif final

Le but n’est pas seulement de “faire marcher” une app isolément, mais de vérifier que chaque application est cohérente avec la suivante, jusqu’à la génération finale des rapports.

Quand chaque maillon de cette chaîne est validé, le projet est réellement prêt à être exploité.


5. ✅ **Lancer les tests** (~30 min)
   ```bash
   python manage.py test
   ```

**Fin mercredi soir** : Backend configuration en place, migrations appliquées

---

### **📅 Jeudi 14 août** - ~8 heures
**Objectif** : Implémenter le module Rapport et tester

**Tâches (6-7 heures)** :

1. ✅ **Implémenter rapport/viewsets.py** (~1.5 heures)
   ```python
   # Créer RapportViewSet avec get_queryset selon le rôle
   class RapportViewSet(viewsets.ModelViewSet):
       serializer_class = RapportSerializer
       permission_classes = [ReadOnlyOrStaff]
       
       def get_queryset(self):
           user = self.request.user
           if user.is_superuser or user.role == 'admin':
               return Rapport.objects.filter(active=True)
           if user.role == 'enseignant':
               # Voir les rapports de leurs élèves
               ids = eleve_ids_pour_enseignant(user)
               return Rapport.objects.filter(utilisateur_id__in=ids, active=True)
           return Rapport.objects.filter(utilisateur=user, active=True)
   ```

2. ✅ **Implémenter rapport/views.py - PDF Generation** (~2.5 heures)
   ```python
   # Fonction 1: generer_bulletin(request, user_id)
   # - Récupérer les notes de l'utilisateur
   # - Générer PDF avec ReportLab
   # - Créer une instance Rapport
   # - Retourner le PDF
   
   # Fonction 2: generer_certificat(request, user_id)
   # - Récupérer les inscriptions de l'utilisateur
   # - Générer PDF certificat de scolarité
   # - Créer une instance Rapport
   
   # Fonction 3: generer_recu(request, paiement_id)
   # - Récupérer le paiement
   # - Générer PDF du reçu
   # - Créer ou mettre à jour Recu dans la DB
   ```

3. ✅ **Ajouter les viewsets aux URLs** (~30 min)
   ```python
   # api/urls.py
   router.register(r'rapports', RapportViewSet, basename='rapports')
   ```

4. ✅ **Tester les endpoints** (~1.5 heures)
   ```bash
   # Créer un superuser pour tester
   python manage.py createsuperuser
   
   # Tester les endpoints
   # GET /api/rapports/
   # POST /api/rapports/
   # GET /api/rapport/bulletin/1/
   # GET /api/rapport/certificat/1/
   # GET /api/rapport/recu/1/
   ```

**Fin jeudi soir** : Module Rapport complètement fonctionnel avec tests

---

### **📅 Vendredi 15 août** - ~8 heures
**Objectif** : Valider le backend et commencer le frontend

**Tâches (7-8 heures)** :

1. ✅ **Valider permissions et serializers** (~1 heure)
   - Tester avec différents rôles (admin, enseignant, élève, parent)
   - Ajouter validations manquantes aux serializers

2. ✅ **Configurer MEDIA** (~1 heure)
   ```python
   # settings.py - ajouter:
   MEDIA_URL = '/media/'
   MEDIA_ROOT = BASE_DIR / 'media'
   
   # urls.py - ajouter:
   from django.conf import settings
   from django.conf.urls.static import static
   
   if settings.DEBUG:
       urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
   ```

3. ✅ **Ajouter logging** (~1 heure)
   ```python
   # settings.py - ajouter configuration logging
   LOGGING = {
       'version': 1,
       'disable_existing_loggers': False,
       'handlers': {
           'file': {
               'level': 'INFO',
               'class': 'logging.FileHandler',
               'filename': BASE_DIR / 'logs' / 'django.log',
           },
       },
       'root': {
           'handlers': ['file'],
           'level': 'INFO',
       },
   }
   ```

4. ✅ **Frontend - Implémenter pages manquantes** (~3 heures)
   - Dashboard.jsx - compléter le chargement des stats
   - EnseignantDashboard.jsx - créer la version enseignant
   - Notes.jsx - liste et création de notes
   - Absences.jsx - liste et création d'absences
   - Paiements.jsx - liste et gestion de paiements

5. ✅ **Tester l'intégration frontend-backend** (~1 heure)
   ```bash
   # Terminal 1: Backend
   cd backend
   python manage.py runserver
   
   # Terminal 2: Frontend
   cd frontend
   npm run dev
   
   # Tester les requêtes depuis le frontend
   ```

**Fin vendredi soir** : Backend complet, frontend partiellement fonctionnel

---

### **📅 Samedi 16 août** - ~10 heures
**Objectif** : Compléter le frontend et tester complètement

**Tâches (8-9 heures)** :

1. ✅ **Implémenter formulaires CRUD frontend** (~3 heures)
   - Créer formulaire élèves (create, update, delete)
   - Créer formulaire classes
   - Créer formulaire notes
   - Créer formulaire absences

2. ✅ **Ajouter gestion d'erreurs** (~2 heures)
   - Gestion globale des erreurs d'API
   - Toasts/notifications d'erreur
   - Retry logic

3. ✅ **Implémenter pages manquantes** (~2 heures)
   - Rapports.jsx - afficher les rapports générés
   - Parametres.jsx - paramètres utilisateur
   - EmploisDuTemps.jsx - affichage des horaires

4. ✅ **Tests complets** (~1.5 heures)
   ```bash
   # Tester tous les rôles:
   # 1. Admin - accès total
   # 2. Enseignant - voir ses classes et élèves
   # 3. Élève - voir ses données
   # 4. Parent - voir données de ses enfants
   ```

**Fin samedi soir** : Projet fonctionnel du bout à bout

---

### **📅 Dimanche 17 août** - ~6 heures
**Objectif** : Tests finaux, documentation, fix bugs

**Tâches (5-6 heures)** :

1. ✅ **Tests de régression** (~1.5 heures)
   - Tous les endpoints
   - Tous les formulaires
   - Permissions et authentification
   
2. ✅ **Générateur de données de test** (~1 heure)
   ```python
   # Créer un script pour générer:
   # - 50 élèves
   # - 10 classes
   # - 5 filières
   # - 10 enseignants
   # - Notes et absences
   ```

3. ✅ **Documentation** (~1 heure)
   - Ajouter docstrings aux views
   - Documenter l'API Swagger
   - Créer SETUP.md

4. ✅ **Fixes finaux** (~1.5 heures)
   - Corriger les bugs identifiés
   - Optimiser les performances
   - Nettoyer le code

**Fin dimanche** : Projet prêt à la présentation

---

## 📊 RÉSUMÉ TEMPOREL

| Jour | Heures | Tâches | État |
|------|--------|--------|------|
| **Mercredi** | 5h | Configuration + migrations | 🔄 Critique |
| **Jeudi** | 7h | Module Rapport complet | 🔄 Critique |
| **Vendredi** | 7h | Backend OK + Frontend début | 🔄 Important |
| **Samedi** | 8h | Frontend complet | 🔄 Important |
| **Dimanche** | 5h | Tests + Documentation | 🔄 Finition |
| **TOTAL** | **32h** | Projet complet | ✅ |

---

## 💡 STRATÉGIE DE RÉSOLUTION - MODE EFFICACITÉ

### **1️⃣ Principe : Faire fonctionner avant de perfectionner**
- Mercredi-jeudi : Faire fonctionner TOUS les endpoints
- Vendredi-samedi : Faire fonctionner l'interface utilisateur
- Dimanche : Polir et tester

### **2️⃣ Paralléliser quand possible**
```
Mercredi soir (après le travail) → Config + migrations (2h)
Jeudi (travail bloqué) → Rapport complet (6h)
Vendredi (après le travail) → Frontend pages principales (4h)
Samedi (toute la journée) → Frontend complet + tests (8h)
Dimanche (avant 18h) → Tests finaux (4h)
```

### **3️⃣ Ordre de priorité stricte**
1. **Rapport (mercredi-jeudi)** - Fonctionnalité clé
2. **API REST complète (jeudi)** - Tous les endpoints
3. **Auth + permissions (vendredi)** - Sécurité
4. **Pages principales frontend (samedi)** - Utilisabilité
5. **Formulaires CRUD (samedi)** - Complétude
6. **Tests + docs (dimanche)** - Qualité

### **4️⃣ Éviter les pièges**
❌ **Ne pas** implémenter Dockerfile/Docker → Pas temps  
❌ **Ne pas** écrire tous les tests unitaires → Prioriser tests intégration  
❌ **Ne pas** faire une UI parfaite → Fonctionnalité d'abord  
❌ **Ne pas** déboguer les petits bugs → Avancer, corriger dimanche  

✅ **À faire** : Tests manuels rapides des scénarios critiques  
✅ **À faire** : Vérifier les permissions à chaque étape  
✅ **À faire** : Commiter régulièrement sur git  

---

## 🎯 COMMENT DÉCIDER SI C'EST FINI

### Lundi matin (avant présentation), vérifier :

**Backend** ✅
- [ ] Tous les endpoints API répondent
- [ ] Authentification fonctionne
- [ ] Permissions contrôlent les accès
- [ ] Rapport génère les PDF
- [ ] Migrations appliquées
- [ ] Pas d'erreurs 500 sur les endpoints principaux

**Frontend** ✅
- [ ] Login fonctionne
- [ ] Dashboard affiche les données
- [ ] Créer un élève fonctionne
- [ ] Créer une note fonctionne
- [ ] Créer une absence fonctionne
- [ ] Télécharger un bulletin fonctionne
- [ ] Voir un reçu de paiement fonctionne

**Sécurité** ✅
- [ ] Élève ne peut voir que ses données
- [ ] Enseignant ne voit que ses classes
- [ ] Parent voit ses enfants
- [ ] Admin voit tout

**Si tous les ✅ sont là → Projet réussi 🎉**

---

## 📝 GUIDE PRATIQUE - JOUR PAR JOUR

### **MERCREDI - Commandes à exécuter**

```bash
# 1. Aller au backend
cd backend

# 2. Activer l'environnement
.venv\Scripts\Activate.ps1

# 3. Éditer .env
# Ajouter variables DB

# 4. Éditer settings.py
# Ajouter CORS, MEDIA, logging

# 5. Créer les migrations
python manage.py makemigrations

# 6. Appliquer les migrations
python manage.py migrate

# 7. Créer un superuser
python manage.py createsuperuser

# 8. Tester le serveur
python manage.py runserver
# Aller à http://localhost:8000/admin
```

### **JEUDI - Commandes à exécuter**

```bash
# 1. Créer rapport/serializers.py
# (Fichier suivant)

# 2. Créer rapport/viewsets.py
# (Fichier suivant)

# 3. Créer rapport/views.py
# (Fichier suivant avec imports)

# 4. Mettre à jour api/urls.py
# Ajouter router.register(r'rapports', RapportViewSet)

# 5. Tester
python manage.py runserver
# GET http://localhost:8000/api/rapports/
# GET http://localhost:8000/api/docs/  (Swagger)
```

### **VENDREDI - Commandes à exécuter**

```bash
# Backend
# 1. Éditer settings.py (MEDIA + logging)
# 2. Éditer urls.py (ajouter static media)
# 3. Tester avec postman

# Frontend
cd ../frontend
npm install
npm run dev
# Aller à http://localhost:5173
# Tester login
```

### **SAMEDI - Commandes à exécuter**

```bash
# Frontend
cd frontend

# 1. Implémenter chaque page:
# src/pages/Eleves.jsx
# src/pages/Notes.jsx
# src/pages/Absences.jsx
# src/pages/Paiements.jsx
# src/pages/Rapports.jsx

# 2. Tester chaque page
npm run dev

# 3. Vérifier lint
npm run lint
```

### **DIMANCHE - Commandes à exécuter**

```bash
# 1. Tests complets
cd backend
python manage.py test

# 2. Générer données de test
python manage.py shell
# >>> créer 50 élèves, 10 classes, etc.

# 3. Vérifier API docs
# http://localhost:8000/api/docs/

# 4. Nettoyer et finaliser
# Vérifier git status
git status
git add .
git commit -m "Projet complet et testé"
```

---

## 🔑 POINTS CLÉS DE SUCCÈS

1. **Commit souvent** → Chaque tâche finie = commit
2. **Tester localement** → Avant de passer à la tâche suivante
3. **Ne pas perfectionner** → Fonctionnalité > Perfection (sauf dimanche)
4. **Garder les traces** → Garder un journal des bugs rencontrés
5. **Rester focus** → Ne pas ajouter de nouvelles features
6. **Dormir suffisamment** → Samedi soir dormir 8h pour dimanche

---

## ⚠️ SI VOUS PRENEZ DU RETARD

**Mercredi retard ?** → Jeudi au lieu de jeudi + vendredi
**Jeudi retard ?** → Sacrifier tests unitaires, faire tests manuels
**Vendredi retard ?** → Réduire nombre de pages frontend (priorité : Dashboard, Eleves, Notes)
**Samedi retard ?** → Dimanche complet + Lundi matin si possible

**À NE PAS SACRIFIER :**
- ✅ Module Rapport fonctionnel
- ✅ Authentification
- ✅ Permissions
- ✅ Dashboard principal
- ✅ CRUD Élèves

**Peut être sacrifié :**
- ❌ Emploi du temps
- ❌ Paramètres utilisateur
- ❌ Tests unitaires complets
- ❌ Docstrings complètes
- ❌ Docker

---

## 📊 Résumé des Lacunes

| Composant | État | Impact |
|-----------|------|--------|
| **Backend - API Base** | ✅ 60% | Fonctionne pour la plupart des CRUD |
| **Backend - Rapports** | ❌ 10% | CRITIQUE - Fonctionnalité clé manquante |
| **Backend - Configuration** | ⚠️ 40% | Problèmes CORS, media, env |
| **Backend - Tests** | ❌ 0% | Aucune couverture de tests |
| **Frontend - Pages** | ⚠️ 20% | Plupart des pages sont vides |
| **Frontend - Intégration** | ⚠️ 30% | Pas de formulaires complets |
| **Déploiement** | ❌ 0% | Pas de configuration produc |
| **Documentation** | ⚠️ 20% | Très peu de documentation |

---

## 🚀 Commandes Essentielles à Exécuter

```bash
# Backend
cd backend

# 1. Activer l'environnement virtuel
.venv\Scripts\Activate.ps1  # Windows

# 2. Installer les dépendances
pip install -r requirements.txt

# 3. Créer les migrations
python manage.py makemigrations

# 4. Appliquer les migrations
python manage.py migrate

# 5. Créer un superuser
python manage.py createsuperuser

# 6. Lancer le serveur
python manage.py runserver

# Frontend
cd frontend
npm install
npm run dev
```

---

## 📞 Questions à Clarifier

1. **Authentification** : Faut-il utiliser JWT ou une autre méthode ?
2. **Rapports** : Quel format pour les rapports ? PDF, Excel, etc. ?
3. **Emploi du temps** : Comment gérer les plannings des classes ?
4. **Notifications** : Faut-il ajouter des notifications (emails, SMS) ?
5. **Audit** : Faut-il tracer les modifications des données ?

---

## 📌 Conclusion

Le projet a une **bonne architecture de base** mais **plusieurs fonctionnalités sont incomplètes ou manquantes**. Le module rapport est critique et doit être implémenté en priorité. Le frontend nécessite aussi un travail significatif pour être fonctionnel.

**Estimation** : 40-60 heures de développement pour rendre le projet production-ready.
