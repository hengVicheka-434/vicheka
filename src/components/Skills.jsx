import React from 'react';
import { ChevronRight } from 'lucide-react';

const Skills = () => {
    const skills = [
        {
            category: 'Frontend',
            items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS']
        },
        {
            category: 'Backend',
            items: ['PHP', 'Java', 'Python']
        },
        {
            category: 'Database',
            items: ['SQL', 'MySQL', 'PostgresSQL']
        },
        {
            category: 'JS/TS Stack',
            items: [
            'Node.js / npm',
            'Cloudflare Workers'
            ]
        },
        {
            category: 'AI & Tools',
            items: [
            'ChatGPT',
            'Gemini',
            'GitHub Copilot',
            'Git',
            'GitHub',
            'VS Code / IntelliJ IDEA / Eclipse / PyCharm'
            ]
        },
        {
            category: 'Design',
            items: [
            'Figma',
            'Canva'
            ]
        },
        {
            category: 'Infrastructure',
            items: ['Website', 'Domain', 'Cloud']
        },
        {
            category: 'Project Management',
            items: [
                'Requirements Definition',
                'Specification Design',
                'Estimation',
                'UI/UX Design',
                'Programming',
                'Bug Fixing'
            ]
        }
    ];

    return (
        <section id="skills" className="py-24 bg-background_dark px-4">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-heading mb-12 text-center text-accent">Technical Skills</h2>
            <div className="grid md:grid-cols-3 gap-8">
            {skills.map((group) => (
                <div key={group.category} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold font-body text-normal mb-4">{group.category}</h3>
                <ul className="space-y-2">
                    {group.items.map(skill => (
                    <li key={skill} className="flex items-center text-gray-700 font-body">
                        <ChevronRight size={14} className="text-accent_hover mr-2" />
                        {skill}
                    </li>
                    ))}
                </ul>
                </div>
            ))}
            </div>
        </div>
        </section>
    );
};

export default Skills;