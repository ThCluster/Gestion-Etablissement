from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response

from backend.comptes.models import Role, Utilisateur
from backend.comptes.permissions import ReadOnlyOrStaff
from backend.comptes.scope import classe_ids_pour_enseignant
from backend.ecole.models import Classe
from backend.ecole.serializers import ClasseSerializer
from backend.register.models import Inscription


class ClasseViewSet(viewsets.ModelViewSet):
    serializer_class = ClasseSerializer
    permission_classes = [ReadOnlyOrStaff]

    def get_queryset(self):
        qs = Classe.objects.filter(active=True)
        user = self.request.user
        if not user.is_authenticated:
            return qs.none()
        if user.is_superuser or getattr(user, 'role', None) == Role.ADMIN:
            return qs
        if getattr(user, 'role', None) == Role.ENSEIGNANT:
            cids = classe_ids_pour_enseignant(user)
            if cids is None:
                return qs.none()
            return qs.filter(pk__in=cids) if cids else qs.none()
        return qs.none()

    @action(detail=True, methods=["post"], url_path="assign")
    def assign(self, request, pk=None):
        """POST /api/classes/{id}/assign/ — affecter des élèves à cette classe."""
        classe = self.get_object()
        student_ids = request.data.get("studentIds", [])

        if not student_ids:
            return Response(
                {"error": "Aucun élève spécifié."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        students = Utilisateur.objects.filter(
            id__in=student_ids, role=Role.ELEVE, is_active=True
        )

        from datetime import date
        annee = f"{date.today().year}-{date.today().year + 1}"

        created = 0
        for student in students:
            _, was_created = Inscription.objects.get_or_create(
                utilisateur=student,
                classe=classe,
                annee_scolaire=annee,
                defaults={"active": True},
            )
            if was_created:
                created += 1

        return Response(
            {"message": f"{created} élève(s) affecté(s) à {classe.nom}."},
            status=status.HTTP_200_OK,
        )


__all__ = ["ClasseViewSet"]
