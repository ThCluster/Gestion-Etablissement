from rest_framework import serializers

from backend.grades.models import Matiere


class MatiereSerializer(serializers.ModelSerializer):
    classe_nom = serializers.CharField(source='classe.nom', read_only=True)

    class Meta:
        model = Matiere
        fields = ['id', 'nom', 'code', 'coefficient', 'classe', 'classe_nom', 'active', 'created_at']
        read_only_fields = ['id', 'created_at']
