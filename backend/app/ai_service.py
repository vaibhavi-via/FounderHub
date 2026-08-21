import json
import re
from .core.config import settings


def demo_analysis(idea: str):
    return {
        "overall_score": 78,
        "problem_strength": 8,
        "market_potential": 8,
        "competition": 6,
        "differentiation": 7,
        "feasibility": 9,
        "summary": f"The idea '{idea}' is promising for early validation. The biggest unknown is real customer willingness to use or pay.",
        "strengths": [
            "Clear user problem",
            "Can be tested with a small MVP",
            "Good opportunity for focused validation"
        ],
        "risks": [
            "Competition may be strong",
            "Customer willingness to pay is unproven"
        ],
        "next_actions": [
            "Interview 15-20 target users",
            "Study 5-10 direct competitors",
            "Create a simple landing page and test interest"
        ]
    }


def extract_json(text: str):
    """Extract JSON even if the model wraps it in markdown."""
    text = text.strip()

    # Remove ```json ... ``` if present
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)

    # Find the first JSON object
    start = text.find("{")
    end = text.rfind("}")

    if start != -1 and end != -1:
        text = text[start:end + 1]

    return json.loads(text)


def analyze_idea(idea: str):

    # Use demo mode if Groq isn't configured
    if settings.ai_demo_mode or not settings.groq_api_key:
        return demo_analysis(idea)

    from groq import Groq

    client = Groq(api_key=settings.groq_api_key)

    prompt = f"""
You are a practical startup validation coach.

Analyze this startup idea:

{idea}

Return ONLY one valid JSON object.

Use exactly these keys:

overall_score
problem_strength
market_potential
competition
differentiation
feasibility
summary
strengths
risks
next_actions

Rules:
- overall_score must be 1-100.
- All other scores must be 1-10.
- strengths must be an array of short strings.
- risks must be an array of short strings.
- next_actions must be an array of 3-5 practical actions.
- summary must be a short paragraph.
- Do not use markdown.
- Do not use ```.

Return JSON only.
"""

    response = client.chat.completions.create(
        model=settings.groq_model,
        temperature=0.2,
        messages=[
            {
                "role": "system",
                "content": "You are a startup validation assistant. Return valid JSON only."
            },
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    content = response.choices[0].message.content

    if not content:
        raise RuntimeError("Groq returned an empty response.")

    try:
        return extract_json(content)
    except json.JSONDecodeError:
        raise RuntimeError(
            f"Groq returned an invalid JSON response: {content[:500]}"
        )