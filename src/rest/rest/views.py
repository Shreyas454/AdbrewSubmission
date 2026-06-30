from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .services import TodoServiceError, ValidationError, todo_service


class TodoListView(APIView):

    def get(self, request):
        try:
            todos = todo_service.get_all_todos()
            return Response(todos, status=status.HTTP_200_OK)
        except TodoServiceError as error:
            return Response({'error': str(error)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def post(self, request):
        try:
            todo = todo_service.create_todo(request.data.get('description'))
            return Response(todo, status=status.HTTP_201_CREATED)
        except ValidationError as error:
            return Response({'error': str(error)}, status=status.HTTP_400_BAD_REQUEST)
        except TodoServiceError as error:
            return Response({'error': str(error)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
