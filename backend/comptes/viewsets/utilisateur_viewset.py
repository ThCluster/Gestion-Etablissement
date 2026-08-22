from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from backend.comptes.models import Role, Utilisateur
from backend.comptes.serializers import UtilisateurSerializer


class UtilisateurViewSet(viewsets.ViewSet):
    """
    GET /api/utilisateurs/              → profil de l'utilisateur connecté
    GET /api/utilisateurs/?role=eleve   → liste filtrée (admin/enseignant seulement)
    GET /api/utilisateurs/me/           → profil de l'utilisateur connecté
    """

    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=["get"], url_path="me")
    def me(self, request):
        """GET /api/utilisateurs/me/ — profil de l'utilisateur connecté."""
        serializer = UtilisateurSerializer(request.user)
        return Response(serializer.data)


    def list(self, request):
        user = request.user
        role_filter = request.query_params.get("role", None)
        parent_filter = request.query_params.get("parent", None)

        if parent_filter == "me":
            qs = Utilisateur.objects.filter(parent=user, is_active=True)
            serializer = UtilisateurSerializer(qs, many=True)
            return Response({
                "count": qs.count(),
                "results": serializer.data,
            })

        if role_filter:
            if user.is_superuser or getattr(user, "role", None) == Role.ADMIN:
                qs = Utilisateur.objects.filter(role=role_filter, is_active=True)
            elif getattr(user, "role", None) == Role.ENSEIGNANT:
                if role_filter == Role.ELEVE:
                    from backend.comptes.scope import eleve_ids_pour_enseignant
                    eids = eleve_ids_pour_enseignant(user)
                    qs = Utilisateur.objects.filter(id__in=eids, is_active=True)
                else:
                    qs = Utilisateur.objects.none()
            else:
                qs = Utilisateur.objects.none()

            serializer = UtilisateurSerializer(qs, many=True)
            return Response(
                {
                    "count": qs.count(),
                    "next": None,
                    "previous": None,
                    "results": serializer.data,
                }
            )

        return Response(UtilisateurSerializer(user).data)

    def retrieve(self, request, pk=None):
        try:
            utilisateur = Utilisateur.objects.get(pk=pk, is_active=True)
        except Utilisateur.DoesNotExist:
            return Response({"error": "Utilisateur non trouvé"}, status=status.HTTP_404_NOT_FOUND)

        user = request.user
        if user.is_superuser or getattr(user, 'role', None) == Role.ADMIN:
            pass
        elif user == utilisateur:
            pass
        elif getattr(user, 'role', None) == Role.ENSEIGNANT:
            from backend.comptes.scope import eleve_ids_pour_enseignant
            eids = eleve_ids_pour_enseignant(user)
            if not eids or utilisateur.id not in eids:
                return Response({"detail": "Non autorisé."}, status=status.HTTP_403_FORBIDDEN)
        elif getattr(user, 'role', None) == Role.PARENT:
            if utilisateur.parent != user:
                return Response({"detail": "Non autorisé."}, status=status.HTTP_403_FORBIDDEN)
        else:
            return Response({"detail": "Non autorisé."}, status=status.HTTP_403_FORBIDDEN)

        serializer = UtilisateurSerializer(utilisateur)
        return Response(serializer.data)

    def partial_update(self, request, pk=None):
        try:
            utilisateur = Utilisateur.objects.get(pk=pk, is_active=True)
        except Utilisateur.DoesNotExist:
            return Response({"error": "Utilisateur non trouvé"}, status=status.HTTP_404_NOT_FOUND)

        user = request.user
        is_admin = user.is_superuser or getattr(user, 'role', None) == Role.ADMIN

        if not is_admin and user != utilisateur:
            return Response({"detail": "Non autorisé."}, status=status.HTTP_403_FORBIDDEN)

        data = request.data.copy()
        if not is_admin:
            data.pop('role', None)
            data.pop('parent', None)
            data.pop('matricule', None)
            data.pop('is_staff', None)
            data.pop('is_superuser', None)

        serializer = UtilisateurSerializer(utilisateur, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def update(self, request, pk=None):
        return self.partial_update(request, pk)


__all__ = ["UtilisateurViewSet"]
