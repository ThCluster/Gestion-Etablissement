from rest_framework import serializers

from backend.ecole.models import Filiere


class FiliereSerializer(serializers.ModelSerializer):
    class Meta:
        model = Filiere
        fields = ['id', 'nom', 'description', 'active', 'created_at']
