from django.contrib import admin
from backend.rapport.models import Rapport


@admin.register(Rapport)
class RapportAdmin(admin.ModelAdmin):
    list_display = ('utilisateur', 'type_document', 'date_generation')
    list_filter = ('type_document', 'date_generation')
    search_fields = ('utilisateur__username', 'type_document')
    readonly_fields = ('date_generation', 'created_at', 'updated_at')
    date_hierarchy = 'date_generation'
