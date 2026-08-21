import json,re
from .core.config import settings
def demo_analysis(idea):
 return {'overall_score':78,'problem_strength':8,'market_potential':8,'competition':6,'differentiation':7,'feasibility':9,'summary':'A promising idea that should be validated with real users before major development.','strengths':['Clear user problem','Focused MVP opportunity','Measurable validation'],'risks':['Competition','Unproven willingness to pay'],'next_actions':['Interview target users','Study competitors','Run a small validation experiment']}
def extract_json(text):
 text=text.strip()
 if text.startswith('```'):
  text=re.sub(r'^```(?:json)?\s*','',text);text=re.sub(r'\s*```$','',text)
 s,e=text.find('{'),text.rfind('}');return json.loads(text[s:e+1] if s>=0 and e>=0 else text)
def analyze_idea(idea):
 if settings.ai_demo_mode or not settings.groq_api_key:return demo_analysis(idea)
 from groq import Groq
 client=Groq(api_key=settings.groq_api_key)
 prompt=f'''Analyze this startup idea:\n{idea}\nReturn ONLY valid JSON with keys overall_score, problem_strength, market_potential, competition, differentiation, feasibility, summary, strengths, risks, next_actions. overall_score 1-100; other scores 1-10. Arrays for strengths, risks and next_actions. Practical actions. No markdown.'''
 r=client.chat.completions.create(model=settings.groq_model,temperature=.2,messages=[{'role':'system','content':'You are a practical startup validation coach. Return valid JSON only.'},{'role':'user','content':prompt}])
 return extract_json(r.choices[0].message.content)
