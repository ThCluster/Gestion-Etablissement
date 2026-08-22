from rest_framework import serializers


class LoginSerializer(serializers.Serializer):
    """Pour le login — accepte l'email de l'utilisateur."""

    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
