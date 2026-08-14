from django.contrib import admin
from backend.finance.models import Paiement, Recu


@admin.register(Paiement)
class PaiementAdmin(admin.ModelAdmin):
    list_display = ('utilisateur', 'montant', 'type_paiement', 'statut', 'date_paiement')
    list_filter = ('type_paiement', 'statut', 'date_paiement')
    search_fields = ('utilisateur__username', 'utilisateur__email', 'reference', 'description')
    readonly_fields = ('created_at',)
    date_hierarchy = 'date_paiement'


@admin.register(Recu)
class RecuAdmin(admin.ModelAdmin):
    list_display = ('numero_recu', 'paiement', 'date_emission')
    list_filter = ('date_emission',)
    search_fields = ('numero_recu', 'paiement__utilisateur__username')
    readonly_fields = ('created_at', 'date_emission')
    date_hierarchy = 'date_emission'