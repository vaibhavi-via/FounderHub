INSERT INTO document_guides
(name, stage, purpose, requirements, steps, official_url)
VALUES
(
    'Business Plan',
    'Planning',
    'Explains the business model and execution plan.',
    'Founders and teams; needed before pilots, funding or formal planning.',
    'Define problem; describe solution; identify customers; explain revenue; add milestones.',
    'Check the relevant official government or regulatory portal for formal requirements.'
),
(
    'Pitch Deck',
    'Funding',
    'Communicates the startup clearly to partners and investors.',
    'Founders; needed when seeking funding or partnerships.',
    'Problem; solution; market; product; traction; business model; team; ask.',
    'Use investor or incubator requirements where applicable.'
),
(
    'Privacy Policy',
    'Compliance',
    'Explains how user data is collected and used.',
    'Apps and websites handling personal data; needed before collecting personal data publicly.',
    'Identify data; purpose; retention; user rights; contact; publish policy.',
    'Check applicable Indian privacy and technology laws.'
),
(
    'Terms & Conditions',
    'Compliance',
    'Defines rules for using the product.',
    'Online products and services; needed before public launch.',
    'Define service; acceptable use; liability; account rules; termination; contact.',
    'Check applicable laws and professional advice for your situation.'
);

INSERT INTO founder_experiences
(founder_name, startup_name, industry, title, situation, action_taken, result, learning, tags)
VALUES
(
    'Aarav Mehta',
    'CampusCart',
    'EdTech',
    'We tested before building',
    'We thought students wanted a full marketplace.',
    'Interviewed 30 students and ran a landing page.',
    'Only 9 showed strong interest.',
    'We narrowed the problem before coding.',
    'validation,students'
),
(
    'Riya Shah',
    'LocalBite',
    'FoodTech',
    'Our first pricing test failed',
    'Our first subscription price was too high.',
    'Tested three price points with a small user group.',
    'The middle price got the most signups.',
    'Pricing should be tested, not assumed.',
    'pricing,validation'
),
(
    'Kabir Joshi',
    'SkillSprint',
    'EdTech',
    'We changed our target customer',
    'College students were hard to convert initially.',
    'Compared interview results across student and fresh-graduate groups.',
    'Fresh graduates showed stronger intent.',
    'Customer discovery can change the original idea.',
    'customers,pivot'
);

INSERT INTO users
(full_name, email, password_hash)
VALUES
(
    'Demo Founder',
    'demo@founderhub.local',
    'demo-password-hash'
)
ON CONFLICT(email) DO NOTHING;