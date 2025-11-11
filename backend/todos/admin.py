# Registrierung des Task-Modells im Django-Admin

from django.contrib import admin
from .models import Task

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'status', 'due_date', 'created_at')    # Columns shown in the admin list
    list_filter = ('status',)                                      # Filter auf der rechten Seite
    search_fields = ('title', 'description')                        # Suchfeld oben

