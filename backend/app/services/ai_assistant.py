import httpx
import logging
import json

logger = logging.getLogger(__name__)

class AIAssistant:
    def __init__(self, provider_url: str = "http://localhost:11434/api/generate", model: str = "llama3.1"):
        self.provider_url = provider_url
        self.model = model

    async def generate_troubleshooting_report(self, incident_context: dict) -> dict:
        prompt = f"""
        Analyze the following network incident and provide a troubleshooting report.
        
        Incident Details:
        Device IP: {incident_context.get('ip_address')}
        Incident Type: {incident_context.get('incident_type')}
        Severity: {incident_context.get('severity')}
        Description: {incident_context.get('description')}
        
        Provide your response in JSON format with the following keys:
        - root_cause: A string explaining the likely root cause.
        - confidence_score: A number between 0 and 1.
        - suggested_fixes: A list of actionable steps.
        - preventive_recommendations: A string with advice on preventing this in the future.
        """

        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": False,
            "format": "json"
        }

        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(self.provider_url, json=payload, timeout=30.0)
                response.raise_for_status()
                data = response.json()
                
                # Ollama returns the JSON string inside 'response'
                response_str = data.get("response", "{}")
                return json.loads(response_str)
        except Exception as e:
            logger.error(f"AI Assistant failed to generate report: {e}")
            return {
                "root_cause": "Unable to contact AI provider.",
                "confidence_score": 0.0,
                "suggested_fixes": ["Manually investigate the device status."],
                "preventive_recommendations": "Ensure AI service is running."
            }

ai_assistant = AIAssistant()
