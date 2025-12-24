import chromadb
from chromadb.utils import embedding_functions
from app.core.config import settings
import os

class VectorStore:
    _client = None
    _collection = None

    @classmethod
    def get_client(cls):
        if cls._client is None:
            # Persist data in a 'chroma_db' folder in the backend directory
            persist_path = os.path.join(os.getcwd(), "chroma_db")
            cls._client = chromadb.PersistentClient(path=persist_path)
        return cls._client

    @classmethod
    def get_collection(cls):
        if cls._collection is None:
            client = cls.get_client()
            # Use default embedding function (all-MiniLM-L6-v2)
            # explicitly setting it ensures consistency
            ef = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="all-MiniLM-L6-v2")
            
            cls._collection = client.get_or_create_collection(
                name="market_news",
                embedding_function=ef
            )
        return cls._collection

    @staticmethod
    def add_documents(documents: list, metadatas: list, ids: list):
        collection = VectorStore.get_collection()
        collection.add(
            documents=documents,
            metadatas=metadatas,
            ids=ids
        )

    @staticmethod
    def query(query_text: str, n_results: int = 5):
        collection = VectorStore.get_collection()
        results = collection.query(
            query_texts=[query_text],
            n_results=n_results
        )
        return results
