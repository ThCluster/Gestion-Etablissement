from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from backend.comptes.models import Utilisateur
from backend.comptes.serializers import LoginSerializer, UtilisateurSerializer


class LoginViewSet(viewsets.ViewSet):
    """POST /api/login/ — authentifier par email et retourner les tokens JWT."""

    permission_classes = [AllowAny]

    def create(self, request):
        from rest_framework_simplejwt.tokens import RefreshToken
        from django.contrib.auth import authenticate

        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():
            email = serializer.validated_data["email"]
            password = serializer.validated_data["password"]

            # Retrouver l'utilisateur par email
            try:
                user_obj = Utilisateur.objects.get(email=email)
            except Utilisateur.DoesNotExist:
                return Response(
                    {"error": "Aucun compte associé à cet email."},
                    status=status.HTTP_401_UNAUTHORIZED,
                )

            # Authentifier avec le username (Django exige username)
            user = authenticate(
                request=request,
                username=user_obj.username,
                password=password,
            )

            if user:
                if not user.is_active:
                    return Response(
                        {"error": "Ce compte est désactivé."},
                        status=status.HTTP_403_FORBIDDEN,
                    )

                refresh = RefreshToken.for_user(user)

                return Response(
                    {
                        "access": str(refresh.access_token),
                        "refresh": str(refresh),
                        "user": UtilisateurSerializer(user).data,
                    },
                    status=status.HTTP_200_OK,
                )

            return Response(
                {"error": "Mot de passe incorrect."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


__all__ = ["LoginViewSet"]
