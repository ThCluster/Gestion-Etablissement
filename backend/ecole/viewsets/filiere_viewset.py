from rest_framework import viewsets

from backend.comptes.models import Role
from backend.comptes.permissions import ReadOnlyOrStaff
from backend.comptes.scope import filiere_ids_pour_enseignant
from backend.ecole.models import Filiere
from backend.ecole.serializers import FiliereSerializer


class FiliereViewSet(viewsets.ModelViewSet):
    serializer_class = FiliereSerializer
    permission_classes = [ReadOnlyOrStaff]

    def get_queryset(self):
        qs = Filiere.objects.filter(active=True)
        user = self.request.user
        if not user.is_authenticated:
            return qs.none()
        if user.is_superuser or getattr(user, 'role', None) == Role.ADMIN:
            return qs
        if getattr(user, 'role', None) == Role.ENSEIGNANT:
            fids = filiere_ids_pour_enseignant(user)
            if fids is None:
                return qs.none()
            return qs.filter(pk__in=fids) if fids else qs.none()
        return qs.none()


__all__ = ["FiliereViewSet"]
