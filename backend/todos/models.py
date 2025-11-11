from django.db import models


class Task(models.Model):
    STATUS_CHOICES = [
        ("offen", "Offen"),                 
        ("in_bearbeitung", "In Bearbeitung"),  
        ("erledigt", "Erledigt"),           
    ]
    title = models.CharField(max_length=200, unique=True)              # Titel der Aufgabe
    description = models.TextField(blank=True)            # Beschreibung 
    status = models.CharField(                          # Neuer Status-Feld
        max_length=20,
        choices=STATUS_CHOICES,
        default="offen"
    )
    due_date = models.DateField(null=True, blank=True)     # Fälligkeitsdatum 
    created_at = models.DateTimeField(auto_now_add=True)   # Erstellt am
    updated_at = models.DateTimeField(auto_now=True)       # Letzte Änderung

    class Meta:
        ordering = ('-created_at',)                        # Neueste zuerst

    def __str__(self):
        return f"{self.title} ({self.status})"
