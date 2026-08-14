from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from backend.comptes.models import Utilisateur


class InscriptionSerializer(serializers.ModelSerializer):
    """Pour créer un nouveau compte."""

    class Meta:
        model = Utilisateur
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'telephone',
            'password',
            'password2',
        ]

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password],
    )
    password2 = serializers.CharField(write_only=True)

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({
                'password': 'Les mots de passe ne correspondent pas.'
            })

        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')
        password = validated_data.pop('password')

        user = Utilisateur(**validated_data)
        user.set_password(password)
        user.save()

        return user
