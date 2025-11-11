# URL-Konfiguration für das Backend-Projekt (Admin + API)
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from todos.views import TaskViewSet

# Router registriert automatisch CRUD-Endpunkte für unser Task-Modell
router = DefaultRouter()
router.register(r"tasks", TaskViewSet, basename="task")

# Haupt-URL-Liste: Admin und API
urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),  # alle Endpunkte unter /api/
]
