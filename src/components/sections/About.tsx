// src/components/sections/About.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/legacy/Card';
import { Badge } from '@/components/ui/Badge';
import { skills } from '@/data/skills';
import {
    ANIMATION_VARIANTS,
    TECH_CATEGORIES,
    PROFESSIONAL_HIGHLIGHTS
} from '@/lib/constants';
import { Trophy, TrendingUp, Zap, Target, Cpu } from 'lucide-react';

// Icon mapping for professional highlights
const iconMap = {
    '🏆': Trophy,
    '⚡': Zap,
    '🚀': TrendingUp,
    '🎯': Target
};

export function About() {
    const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {} as Record<string, typeof skills>);

    // Numbers taken verbatim from the current resume.
    const resumeStats = [
        { value: '150+', label: 'Insurance carriers (PDF auto-fill)', color: 'text-ai-blue' },
        { value: '500K+', label: 'Lines of VB6 code analyzed', color: 'text-ai-purple' },
        { value: '50K+', label: 'Workflow mappings generated', color: 'text-ai-blue' },
        { value: '~70%', label: 'Less manual dependency analysis', color: 'text-ai-purple' }
    ];

    return (
        <section id="about" className="py-20 bg-ai-gray">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={ANIMATION_VARIANTS.stagger}
                    className="text-center mb-16"
                >
                    <motion.h2
                        variants={ANIMATION_VARIANTS.fadeIn}
                        className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
                    >
                        About Me
                    </motion.h2>
                    <motion.p
                        variants={ANIMATION_VARIANTS.fadeIn}
                        className="text-xl text-gray-300 max-w-4xl mx-auto"
                    >
                        Data Scientist • 5+ years of experience building Generative AI, Agentic AI and RAG systems •
                        Winner of the NVIDIA AI NIM Hackathon at the NVIDIA AI Summit 2024
                    </motion.p>
                </motion.div>

                {/* Professional Overview */}
                <div>
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={ANIMATION_VARIANTS.stagger}
                            className="grid md:grid-cols-2 gap-8"
                        >
                            {/* Left Column - Professional Highlights */}
                            <div className="space-y-6">
                                <motion.div variants={ANIMATION_VARIANTS.slideIn}>
                                    <Card>
                                        <h3 className="text-2xl font-bold mb-6 text-ai-blue flex items-center gap-2">
                                            <Trophy className="w-6 h-6" />
                                            Professional Highlights
                                        </h3>
                                        <div className="space-y-6">
                                            {PROFESSIONAL_HIGHLIGHTS.map((highlight, index) => {
                                                const IconComponent = iconMap[highlight.icon as keyof typeof iconMap];
                                                return (
                                                    <motion.div 
                                                        key={index} 
                                                        className="flex gap-4 group cursor-pointer"
                                                        whileHover={{ scale: 1.02 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        <div className="bg-ai-blue bg-opacity-20 p-3 rounded-lg flex-shrink-0 group-hover:bg-opacity-30 transition-all duration-300">
                                                            <IconComponent className="w-6 h-6 text-ai-blue group-hover:scale-110 transition-transform duration-300" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold text-white mb-1 group-hover:text-ai-blue transition-colors duration-300">
                                                                {highlight.title}
                                                            </h4>
                                                            <p className="text-gray-300 text-sm mb-2">
                                                                {highlight.description}
                                                            </p>
                                                            <Badge variant="outline" size="sm">
                                                                {highlight.metric}
                                                            </Badge>
                                                        </div>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </Card>
                                </motion.div>

                                <motion.div variants={ANIMATION_VARIANTS.slideIn}>
                                    <Card>
                                        <h3 className="text-xl font-bold mb-4 text-ai-purple flex items-center gap-2">
                                            <Cpu className="w-5 h-5" />
                                            Selected Results
                                        </h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            {resumeStats.map((stat) => (
                                                <div key={stat.label} className="text-center p-4 bg-ai-dark rounded-lg metric-glow">
                                                    <div className={`text-2xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
                                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </Card>
                                </motion.div>
                            </div>

                            {/* Right Column - Quick Skills Overview */}
                            <div className="space-y-6">
                                <motion.div variants={ANIMATION_VARIANTS.slideIn}>
                                    <Card>
                                        <h3 className="text-2xl font-bold mb-6 text-ai-blue">Technology Stack</h3>
                                        <div className="space-y-4">
                                            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
                                                <div key={category}>
                                                    <h4
                                                        className="text-sm font-semibold mb-2"
                                                        style={{ color: TECH_CATEGORIES[category as keyof typeof TECH_CATEGORIES] }}
                                                    >
                                                        {category}
                                                    </h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {categorySkills.map((skill) => (
                                                            <Badge
                                                                key={skill.name}
                                                                variant="outline"
                                                                size="sm"
                                                            >
                                                                {skill.name}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </Card>
                                </motion.div>
                            </div>
                        </motion.div>
                </div>
            </div>
        </section>
    );
}