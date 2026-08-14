from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from backend.comptes.models import Utilisateur
from backend.comptes.serializers import InscriptionSerializer, UtilisateurSerializer


class InscriptionViewSet(viewsets.ViewSet):
    """POST /api/inscriptions/ — créer un nouveau compte."""

    permission_classes = [AllowAny]

    def create(self, request):
        serializer = InscriptionSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()
            return Response(
                {
                    "message": "Compte créé avec succès",
                    "user": UtilisateurSerializer(user).data,
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


__all__ = ["InscriptionViewSet"]
