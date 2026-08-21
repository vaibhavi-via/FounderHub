INSERT INTO users (email, full_name) VALUES
('demo@founderhub.local','Demo Founder')
ON CONFLICT (email) DO NOTHING;

INSERT INTO founder_cases (founder_name,title,industry,stage,problem,action,result,learning,next_action,is_anonymous) VALUES
('Anonymous Founder','Student SaaS validation','SaaS','Validation','Students were unsure about paying.','Interviewed 30 users.','18 showed interest.','Interest is not the same as willingness to pay.','Test pricing.',TRUE),
('Aarav Mehta','Campus marketplace focus','Marketplace','MVP','Launch was too broad.','Focused on one college.','Engagement improved.','Start narrow and learn quickly.','Repeat at another campus.',FALSE),
('Anonymous Founder','EdTech retention experiment','EdTech','Early Users','Users liked the demo but did not return.','Collected weekly feedback.','One feature dominated requests.','Retention can reveal product priorities.','Build the requested feature.',TRUE);

INSERT INTO document_guides (name,stage,purpose,requirements,steps,official_url) VALUES
('Founder Agreement','Team','Clarifies founder roles and ownership.','Founder details, roles, ownership terms.','Discuss roles; document terms; review with an appropriate professional.',''),
('Business Registration Guide','Company Setup','Provides a structured checklist for company setup.','Depends on country and business structure.','Identify structure; verify current official requirements; complete the relevant official process.','https://www.mca.gov.in/'),
('Customer Interview Notes','Validation','Keeps validation research consistent.','Questions, participant notes, findings.','Prepare questions; conduct interviews; summarize patterns; record decisions.','');


-- SELECT * FROM founder_cases;