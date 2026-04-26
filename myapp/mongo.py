from pymongo import MongoClient
from django.conf import settings

client = MongoClient(settings.MONGO_DB_URI)

db = client["test1"]          # database name
collection = db["collection2"]  # collection name