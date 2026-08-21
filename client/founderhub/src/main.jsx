import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Rocket,
  Brain,
  BookOpen,
  FlaskConical,
  Users,
  Upload,
  Plus,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import './styles.css';

const API = import.meta.env.VITE_API_BASE_URL;

const nav = [
  ['Dashboard', Rocket],
  ['AI Validation', Brain],
  ['Roadmap', ArrowRight],
  ['Experiments', FlaskConical],
  ['Founder Experiences', Users],
  ['Documentation', BookOpen],
  ['OCR Documents', Upload]
];

function Card({ title, icon, children }) {
  return (
    <section className="card">
      <div className="cardhead">
        {icon}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Analysis({ a }) {
  return (
    <div className="analysis">
      <div className="bigscore">
        {a.overall_score}
        <small>/100</small>
      </div>

      <div className="metrics">
        {[
          'problem_strength',
          'market_potential',
          'competition',
          'differentiation',
          'feasibility'
        ].map(k => (
          <div key={k}>
            <b>{k.replaceAll('_', ' ')}</b>
            <strong>{a[k]}/10</strong>
          </div>
        ))}
      </div>

      <p>{a.summary}</p>

      <h3>Strengths</h3>
      <ul>
        {a.strengths?.map(x => <li key={x}>{x}</li>)}
      </ul>

      <h3>Risks</h3>
      <ul>
        {a.risks?.map(x => <li key={x}>{x}</li>)}
      </ul>

      <h3>Next actions</h3>
      <ol>
        {a.next_actions?.map(x => <li key={x}>{x}</li>)}
      </ol>
    </div>
  );
}

function App() {
  const [active, setActive] = useState('Dashboard');

  const [idea, setIdea] = useState(
    'AI platform that helps college students find internships'
  );

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const [experiences, setExperiences] = useState([]);
  const [docs, setDocs] = useState([]);

  const [startup, setStartup] = useState({
    name: 'My Startup',
    industry: 'EdTech',
    stage: 'Idea',
    problem: '',
    solution: '',
    target_customer: ''
  });

  useEffect(() => {
    fetch(API + '/api/experiences')
      .then(r => r.json())
      .then(setExperiences)
      .catch(() => {});

    fetch(API + '/api/documents')
      .then(r => r.json())
      .then(setDocs)
      .catch(() => {});
  }, []);

  async function analyze() {
    setLoading(true);

    try {
      const r = await fetch(API + '/api/ai/idea-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ idea })
      });

      setAnalysis(await r.json());
    } finally {
      setLoading(false);
    }
  }

  async function saveStartup() {
    const r = await fetch(API + '/api/startups', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(startup)
    });

    alert(
      r.ok
        ? 'Startup saved to PostgreSQL'
        : 'Could not save startup'
    );
  }

  return (
    <div className="app">

      <aside>

        <div className="brand">
          <div className="logo">F</div>

          <div>
            <b>FounderHub</b>
            <small>Build. Validate. Grow.</small>
          </div>
        </div>

        {nav.map(([x, I]) => (
          <button
            key={x}
            className={active === x ? 'nav active' : 'nav'}
            onClick={() => setActive(x)}
          >
            <I size={18} />
            {x}
          </button>
        ))}

      </aside>

      <main>

        <header>

          <div>
            <span className="eyebrow">
              FOUNDER WORKSPACE
            </span>

            <h1>{active}</h1>

            <p>
              Build with evidence, not assumptions.
            </p>
          </div>

          <button
            className="primary"
            onClick={saveStartup}
          >
            <Plus size={18} />
            Save Startup
          </button>

        </header>

        {active === 'Dashboard' && (
          <>
            <section className="hero">

              <div>
                <span className="pill">
                  MVP WORKSPACE
                </span>

                <h2>
                  Turn an idea into a validated startup.
                </h2>

                <p>
                  Validate ideas, track experiments,
                  learn from founder history and complete
                  essential documentation step by step.
                </p>
              </div>

              <div className="scoreCircle">
                42%
                <small>journey</small>
              </div>

            </section>

            <div className="grid">

              <Card
                title="AI Idea Validation"
                icon={<Brain />}
              >
                <textarea
                  value={idea}
                  onChange={e => setIdea(e.target.value)}
                />

                <button
                  className="primary"
                  onClick={analyze}
                >
                  {loading
                    ? 'Analyzing...'
                    : 'Analyze with AI'}
                </button>

                {analysis && (
                  <Analysis a={analysis} />
                )}

              </Card>

              <Card
                title="Startup Profile"
                icon={<Rocket />}
              >
                <input
                  placeholder="Startup name"
                  value={startup.name}
                  onChange={e =>
                    setStartup({
                      ...startup,
                      name: e.target.value
                    })
                  }
                />

                <input
                  placeholder="Industry"
                  value={startup.industry}
                  onChange={e =>
                    setStartup({
                      ...startup,
                      industry: e.target.value
                    })
                  }
                />

                <textarea
                  placeholder="Problem"
                  value={startup.problem}
                  onChange={e =>
                    setStartup({
                      ...startup,
                      problem: e.target.value
                    })
                  }
                />

                <button
                  className="secondary"
                  onClick={saveStartup}
                >
                  Save to PostgreSQL
                </button>

              </Card>

            </div>
          </>
        )}

        {active === 'AI Validation' && (
          <Card
            title="AI Idea Validation"
            icon={<Brain />}
          >
            <textarea
              value={idea}
              onChange={e => setIdea(e.target.value)}
            />

            <button
              className="primary"
              onClick={analyze}
            >
              {loading
                ? 'Analyzing...'
                : 'Analyze with AI'}
            </button>

            {analysis && (
              <Analysis a={analysis} />
            )}

          </Card>
        )}

        {active === 'Founder Experiences' && (
          <Card
            title="Learn from founder history"
            icon={<Users />}
          >

            {experiences.map(e => (
              <article
                className="experience"
                key={e.id}
              >

                <span className="tag">
                  {e.industry}
                </span>

                <h3>{e.title}</h3>

                <p>{e.situation}</p>

                <b>Action:</b>
                <p>{e.action_taken}</p>

                <b>Result:</b>
                <p>{e.result}</p>

                <b>Learning:</b>
                <p>{e.learning}</p>

              </article>
            ))}

          </Card>
        )}

        {active === 'Documentation' && (
          <Card
            title="Documentation, step by step"
            icon={<BookOpen />}
          >

            {docs.map(d => (
              <article
                className="doc"
                key={d.id}
              >

                <h3>{d.name}</h3>

                <span className="tag">
                  {d.stage}
                </span>

                <p>
                  <b>Purpose:</b> {d.purpose}
                </p>

                <p>
                  <b>Requirements:</b> {d.requirements}
                </p>

                <p>
                  <b>Steps:</b> {d.steps}
                </p>

                {d.official_url && (
                  <p>
                    <b>Official Reference:</b>{' '}
                    {d.official_url}
                  </p>
                )}

              </article>
            ))}

          </Card>
        )}

        {active === 'Roadmap' && (
          <Card
            title="Founder roadmap"
            icon={<ArrowRight />}
          >

            <div className="steps">

              {[
                'Idea',
                'Problem validation',
                'Customer research',
                'Competition',
                'Validation experiment',
                'MVP',
                'First users',
                'Growth'
              ].map((s, i) => (

                <div
                  className="step"
                  key={s}
                >

                  <div>{i + 1}</div>

                  <section>
                    <b>{s}</b>

                    <p>
                      Define, test and record evidence
                      before moving forward.
                    </p>
                  </section>

                  <CheckCircle size={18} />

                </div>

              ))}

            </div>

          </Card>
        )}

        {active === 'Experiments' && (
          <Card
            title="Experiment tracker"
            icon={<FlaskConical />}
          >

            <p>
              Create a hypothesis, run an experiment,
              record the result and capture what you learned.
            </p>

            <input placeholder="Hypothesis" />

            <textarea placeholder="Experiment" />

            <textarea placeholder="Result" />

            <textarea placeholder="Learning" />

            <textarea placeholder="Next action" />

            <button className="primary">
              <Plus size={17} />
              Add Experiment
            </button>

          </Card>
        )}

        {active === 'OCR Documents' && (
          <Card
            title="Tesseract OCR"
            icon={<Upload />}
          >

            <p>
              Upload a document image and extract
              its text locally with Tesseract.
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={async e => {

                const f = e.target.files[0];

                if (!f) return;

                const fd = new FormData();

                fd.append('file', f);

                const r = await fetch(
                  API + '/api/ocr/extract',
                  {
                    method: 'POST',
                    body: fd
                  }
                );

                const j = await r.json();

                alert(j.text || j.detail);
              }}
            />

          </Card>
        )}

      </main>

    </div>
  );
}

createRoot(
  document.getElementById('root')
).render(<App />);