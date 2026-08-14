from django.core.management.base import BaseCommand
from backend.comptes.models import Utilisateur


class Command(BaseCommand):
    help = 'Clear all users from database'

    def handle(self, *args, **options):
        count = Utilisateur.objects.all().count()
        Utilisateur.objects.all().delete()
        self.stdout.write(
            self.style.SUCCESS(f'✅ {count} utilisateurs supprimés de la base de données')
        )
        self.stdout.write(
            self.style.SUCCESS('🗑️ Base de données vide!')
        )
