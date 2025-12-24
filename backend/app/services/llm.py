import google.generativeai as genai
from app.core.config import settings
from typing import List, Dict
import aiohttp
import json

class LLMService:
    _model = None
    _provider = None # 'gemini', 'ollama', 'fallback'

    @classmethod
    def initialize(cls):
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            cls._model = genai.GenerativeModel('gemini-pro')
            cls._provider = 'gemini'
        else:
            # Check if Ollama is running (we'll check dynamically in generate)
            cls._provider = 'check_ollama'

    @classmethod
    async def generate_answer(cls, query: str, context: List[Dict]) -> str:
        if not cls._provider:
            cls.initialize()

        # Prepare context string
        context_str = "\n\n".join([
            f"Source: {item['metadata']['source']} ({item['metadata']['published_at']})\n"
            f"Sentiment: {item['metadata'].get('sentiment', 'neutral')}\n"
            f"Content: {item['content']}"
            for item in context
        ])

        # 1. Try Gemini
        if cls._provider == 'gemini' and cls._model:
            try:
                prompt = f"""
                You are a professional financial analyst for MarketIQ.
                
                User Question: {query}
                
                News Context:
                {context_str}
                
                Instructions:
                1. PRIORITIZE the provided News Context. If it answers the question, use it and cite sources.
                2. If the News Context is missing or irrelevant, use your GENERAL KNOWLEDGE to answer.
                3. Provide MEANINGFUL insights. Don't just say "I don't know". Explain the concepts or trends.
                4. If answering from general knowledge, explicitly state: "Based on general market knowledge..."
                5. Do not make up specific numbers or recent news if you don't have them.
                """
                response = cls._model.generate_content(prompt)
                return response.text
            except Exception as e:
                print(f"Gemini Error: {e}")
                # Fall through to next option

        # 2. Try Ollama (Local)
        try:
            print("Attempting to connect to Ollama...")
            async with aiohttp.ClientSession() as session:
                # Check if Ollama is reachable
                async with session.get('http://localhost:11434/api/tags', timeout=2) as resp:
                    print(f"Ollama check status: {resp.status}")
                    if resp.status == 200:
                        # Ollama is running, try to generate
                        print("Ollama is running. Generating response...")
                        payload = {
                            "model": "llama3",
                            "prompt": f"Context:\n{context_str}\n\nQuestion: {query}\n\nInstructions: Use the context if relevant. Otherwise use general knowledge. Provide meaningful insights. Answer as a financial analyst:",
                            "stream": False
                        }
                        async with session.post('http://localhost:11434/api/generate', json=payload, timeout=90) as gen_resp:
                            if gen_resp.status == 200:
                                result = await gen_resp.json()
                                print("Ollama response received.")
                                return result.get('response', "Ollama generated an empty response.")
                            else:
                                print(f"Ollama generation failed: {gen_resp.status}")
        except Exception as e:
            print(f"Ollama Error (or timeout): {e}")
            pass # Ollama not running, failed, or timed out

        # 3. Fallback (Rule-Based)
        return cls._generate_fallback_answer(query, context)

    @staticmethod
    def _generate_fallback_answer(query: str, context: List[Dict]) -> str:
        if not context:
            return "I couldn't find any relevant news to answer your question."
        
        # Simple synthesis
        sources = set(item['metadata']['source'] for item in context)
        sentiments = [item['metadata'].get('sentiment', 'neutral') for item in context]
        positive = sentiments.count('positive')
        negative = sentiments.count('negative')
        
        sentiment_summary = "mixed"
        if positive > negative: sentiment_summary = "mostly positive"
        elif negative > positive: sentiment_summary = "mostly negative"
        
        titles = [item['metadata'].get('title', 'Unknown Title') for item in context[:3]]
        
        return (
            f"I found {len(context)} articles from {', '.join(sources)}. "
            f"The general sentiment appears to be {sentiment_summary}. "
            f"Top headlines include: '{titles[0]}' and '{titles[1] if len(titles) > 1 else '...'}'."
        )

    @classmethod
    async def generate_brief(cls, context: List[Dict]) -> str:
        if not cls._provider:
            cls.initialize()

        context_str = "\n".join([
            f"- {item['title']} (Sentiment: {item['sentiment_label']})"
            for item in context
        ])

        prompt = f"""
        You are a senior financial analyst. Write a concise "Morning Briefing" (max 150 words) based on these latest headlines:
        {context_str}

        Focus on the overall market mood and key events. Be professional and direct.
        """

        # 1. Try Gemini
        if cls._provider == 'gemini' and cls._model:
            try:
                response = cls._model.generate_content(prompt)
                return response.text
            except Exception:
                pass

        # 2. Try Ollama
        try:
            async with aiohttp.ClientSession() as session:
                payload = {
                    "model": "llama3",
                    "prompt": prompt,
                    "stream": False
                }
                async with session.post('http://localhost:11434/api/generate', json=payload, timeout=60) as resp:
                    if resp.status == 200:
                        result = await resp.json()
                        return result.get('response', "No response generated.")
        except Exception:
            pass

        # 3. Fallback
        return f"Market Update: We are tracking {len(context)} new stories. Top headline: {context[0]['title'] if context else 'No news yet'}."

    @classmethod
    async def generate_insights(cls, metrics: Dict) -> str:
        if not cls._provider:
            cls.initialize()

        prompt = f"""
        Analyze these trade metrics for a user:
        - Win Rate: {metrics['win_rate']}%
        - Profit Factor: {metrics['profit_factor']}
        - Total Trades: {metrics['total_trades']}
        - Best Trade: {metrics['best_trade']}
        - Worst Trade: {metrics['worst_trade']}

        Provide 3 short, actionable bullet points of advice. Be encouraging but realistic.
        """

        # 1. Try Gemini
        if cls._provider == 'gemini' and cls._model:
            try:
                response = cls._model.generate_content(prompt)
                return response.text
            except Exception:
                pass

        # 2. Try Ollama
        try:
            async with aiohttp.ClientSession() as session:
                payload = {
                    "model": "llama3",
                    "prompt": prompt,
                    "stream": False
                }
                async with session.post('http://localhost:11434/api/generate', json=payload, timeout=60) as resp:
                    if resp.status == 200:
                        result = await resp.json()
                        return result.get('response', "No response generated.")
        except Exception:
            pass

        # 3. Fallback
        return "Keep tracking your trades! A higher win rate and profit factor > 1.5 are good goals."
