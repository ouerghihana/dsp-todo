from django.db.models import Q
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Task
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all().order_by("-created_at")
    serializer_class = TaskSerializer

    def get_queryset(self):
        # einfache Filter und Suche: ?status=offen|in_bearbeitung|erledigt & ?search=Text
        qs = super().get_queryset()

        # Filter nach Status
        status = self.request.query_params.get("status")
        if status in ["offen", "in_bearbeitung", "erledigt"]:
            qs = qs.filter(status=status)

        # Suchfunktion (Titel oder Beschreibung)
        search = self.request.query_params.get("search")
        if search:
            qs = qs.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )

        return qs

    @action(detail=True, methods=["post"])
    def next_status(self, request, pk=None):
        """
        Benutzerdefinierte Aktion: /api/tasks/<id>/next_status/
        - wechselt automatisch zum nächsten Status (offen → in_bearbeitung → erledigt)
        """
        task = self.get_object()
        if task.status == "offen":
            task.status = "in_bearbeitung"
        elif task.status == "in_bearbeitung":
            task.status = "erledigt"
        else:
            task.status = "offen"
        task.save()
        return Response(TaskSerializer(task).data)
