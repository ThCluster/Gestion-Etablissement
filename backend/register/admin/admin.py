from django.contrib import admin
from backend.register.models import Inscription


@admin.register(Inscription)
class InscriptionAdmin(admin.ModelAdmin):
    list_display = ('utilisateur', 'classe', 'annee_scolaire', 'date_inscription')
    list_filter = ('annee_scolaire', 'date_inscription', 'classe')
    search_fields = ('utilisateur__username', 'utilisateur__email', 'classe__nom')
    readonly_fields = ('date_inscription',)
    date_hierarchy = 'date_inscription'