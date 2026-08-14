from rest_framework import serializers

class LoginSerializer(serializers.Serializer):
    """Pour le login."""

    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
