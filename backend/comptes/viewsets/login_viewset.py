from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate

from backend.comptes.serializers import LoginSerializer, UtilisateurSerializer


class LoginViewSet(viewsets.ViewSet):
    """POST /api/login/ — authentifier et retourner les tokens JWT."""

    permission_classes = [AllowAny]

    def create(self, request):
        from rest_framework_simplejwt.tokens import RefreshToken

        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():
            username = serializer.validated_data["username"]
            password = serializer.validated_data["password"]

            user = authenticate(request=request, username=username, password=password)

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
                {"error": "Identifiants invalides (DEBUG)"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


__all__ = ["LoginViewSet"]
