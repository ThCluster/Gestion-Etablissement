from rest_framework import serializers

from backend.ecole.models import Classe


class ClasseSerializer(serializers.ModelSerializer):
    filiere_nom = serializers.CharField(source='filiere.nom', read_only=True)
    enseignant_responsable_nom = serializers.SerializerMethodField()

    def get_enseignant_responsable_nom(self, obj):
        user = getattr(obj, 'enseignant_responsable', None)
        if not user:
            return ''
        return user.get_full_name() or user.username

    class Meta:
        model = Classe
        fields = [
            'id',
            'nom',
            'niveau',
            'capacite',
            'filiere',
            'filiere_nom',
            'enseignant_responsable',
            'enseignant_responsable_nom',
            'active',
            'created_at',
        ]
