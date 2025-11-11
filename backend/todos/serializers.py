# Serializer für das Task-Modell (wandelt DB-Objekte <-> JSON)
from rest_framework import serializers
from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = "__all__"  # Alle Felder des Modells serialisieren
        read_only_fields = [
            "created_at",
            "updated_at",
        ]  # Diese Felder werden automatisch gesetzt

    # Validierung für das Feld "title"
    def validate_title(self, value):
        # Wenn der Titel nur Leerzeichen oder leer ist → Fehler
        if not value.strip():
            raise serializers.ValidationError("Der Titel darf nicht leer sein.")
        return value
