import logging
import os

from pymongo import MongoClient

logger = logging.getLogger(__name__)


class ValidationError(Exception):
    pass


class TodoServiceError(Exception):
    pass

class TodoService:

    def __init__(self):
        mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
        self._db = MongoClient(mongo_uri)['test_db']

    @staticmethod
    def serialize_todo(todo):
        return {
            'id': str(todo['_id']),
            'description': todo['description'],
        }

    def get_all_todos(self):
        try:
            todos = self._db.todos.find()
            return [self.serialize_todo(todo) for todo in todos]
        except Exception:
            logger.exception('Failed to fetch todos from database')
            raise TodoServiceError('Failed to fetch todos')

    def create_todo(self, description):
        normalized_description = (description or '').strip()
        if not normalized_description:
            raise ValidationError('description is required')

        try:
            result = self._db.todos.insert_one({'description': normalized_description})
            todo = self._db.todos.find_one({'_id': result.inserted_id})
            return self.serialize_todo(todo)
        except ValidationError:
            raise
        except Exception:
            logger.exception('Failed to create todo in database')
            raise TodoServiceError('Failed to create todo')


todo_service = TodoService()
