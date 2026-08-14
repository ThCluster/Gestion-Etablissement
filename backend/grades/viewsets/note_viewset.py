from rest_framework import viewsets

from backend.comptes.permissions import ReadOnlyOrStaff
from backend.grades.models import Note
from backend.grades.serializers import NoteSerializer


class NoteViewSet(viewsets.ModelViewSet):
    serializer_class = NoteSerializer
    permission_classes = [ReadOnlyOrStaff]

    def get_queryset(self):
        return Note.objects.filter(active=True)


__all__ = ["NoteViewSet"]
