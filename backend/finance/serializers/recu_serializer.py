from rest_framework import serializers

from backend.finance.models import Recu


class RecuSerializer(serializers.ModelSerializer):
    paiement_reference = serializers.CharField(source='paiement.reference', read_only=True)

    class Meta:
        model = Recu
        fields = [
            'id',
            'paiement',
            'paiement_reference',
            'numero_recu',
            'date_emission',
            'active',
            'created_at',
        ]
        read_only_fields = ['id', 'date_emission', 'created_at']
