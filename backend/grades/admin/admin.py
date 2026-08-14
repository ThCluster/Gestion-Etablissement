from django.contrib import admin
from backend.grades.models import Matiere, Note


@admin.register(Matiere)
class MatiereAdmin(admin.ModelAdmin):
    list_display = ('nom', 'code', 'coefficient', 'classe', 'enseignant')
    list_filter = ('classe', 'coefficient')
    search_fields = ('nom', 'code', 'classe__nom', 'enseignant__username')


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display = ('utilisateur', 'matiere', 'note', 'note_max', 'date_evaluation')
    list_filter = ('matiere', 'date_evaluation')
    search_fields = ('utilisateur__username', 'matiere__nom')
    readonly_fields = ('created_at',)
    date_hierarchy = 'date_evaluation'