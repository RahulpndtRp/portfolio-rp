// src/components/sections/Resume.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Download,
    Calendar,
    Award,
    ExternalLink,
    Building,
    Briefcase,
    GraduationCap,
    Trophy,
    Shield
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
    experiences,
    education,
    achievements,
    certifications
} from '@/data/experience';
import { ANIMATION_VARIANTS } from '@/lib/constants';

export function Resume() {
    const [activeTab, setActiveTab] = useState<'experience' | 'achievements' | 'certifications' | 'education'>('experience');

    const tabs = [
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'achievements', label: 'Achievements', icon: Trophy },
        { id: 'certifications', label: 'Certifications', icon: Shield },
        { id: 'education', label: 'Education', icon: GraduationCap }
    ];

    return (
        <section id="resume" className="py-20 bg-ai-gray">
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
                        Professional Journey
                    </motion.h2>
                    <motion.p
                        variants={ANIMATION_VARIANTS.fadeIn}
                        className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
                    >
                        AI/ML Computational Science Senior Analyst at Accenture • 5+ years of experience •
                        Winner of the NVIDIA AI NIM Hackathon at the NVIDIA AI Summit 2024
                    </motion.p>

                    <motion.div variants={ANIMATION_VARIANTS.fadeIn}>
                        <a
                            href="/Rahul_Pandey_Resume.pdf"
                            download="Rahul_Pandey_Resume.pdf"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-ai-blue text-ai-dark font-semibold hover:bg-ai-purple hover:text-white transition-colors duration-200"
                        >
                            <Download className="w-5 h-5" />
                            Download Resume
                        </a>
                    </motion.div>
                </motion.div>

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Left Sidebar - Skills & Download */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={ANIMATION_VARIANTS.stagger}
                        className="lg:col-span-1 space-y-6"
                    >
                        {/* Core Arsenal */}
                        <motion.div variants={ANIMATION_VARIANTS.slideIn}>
                            <Card>
                                <CardContent>
                                    <h3 className="text-lg font-bold text-ai-purple mb-4 flex items-center gap-2">
                                        <Briefcase className="w-5 h-5" />
                                        Core Arsenal
                                    </h3>
                                    
                                    {/* Main Domains */}
                                    <div className="space-y-3 mb-6">
                                        {[
                                            {
                                                name: 'Data Science',
                                                icon: '📊',
                                                description: 'ML • Analytics • Insights'
                                            },
                                            {
                                                name: 'Generative AI',
                                                icon: '🤖',
                                                description: 'LLMs • RAG • Fine-tuning'
                                            },
                                            {
                                                name: 'Agentic AI',
                                                icon: '🔗',
                                                description: 'Multi-Agent • Orchestration'
                                            }
                                        ].map((domain, index) => (
                                            <motion.div
                                                key={domain.name}
                                                className="p-4 bg-gradient-to-r from-ai-blue/10 to-ai-purple/10 border border-ai-blue/20 hover:border-ai-blue/40 rounded-xl backdrop-blur-sm relative overflow-hidden transition-all duration-300"
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.15 }}
                                                whileHover={{ scale: 1.02 }}
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-ai-blue/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                                                <div className="relative flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-ai-blue to-ai-purple rounded-lg flex items-center justify-center">
                                                        <span className="text-lg">{domain.icon}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white text-sm">{domain.name}</h4>
                                                        <p className="text-gray-300 text-xs">{domain.description}</p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Detailed Tech Stack Link */}
                                    <div className="pt-4 border-t border-ai-blue/20">
                                        <motion.button
                                            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                                            className="w-full p-4 bg-gradient-to-r from-ai-blue/20 to-ai-purple/20 border border-ai-blue/30 rounded-xl hover:border-ai-blue/50 transition-all duration-300 group"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="text-left">
                                                    <h4 className="font-semibold text-white text-sm">Detailed Technical Stack</h4>
                                                    <p className="text-gray-400 text-xs">Full skills list by category</p>
                                                </div>
                                                <motion.div
                                                    className="text-ai-blue group-hover:text-ai-purple transition-colors"
                                                    whileHover={{ x: 4 }}
                                                >
                                                    <ExternalLink className="w-5 h-5" />
                                                </motion.div>
                                            </div>
                                        </motion.button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </motion.div>

                    {/* Main Content - Experience & Details */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={ANIMATION_VARIANTS.stagger}
                        className="lg:col-span-3 space-y-6"
                    >
                        {/* Tab Navigation */}
                        <motion.div variants={ANIMATION_VARIANTS.fadeIn}>
                            <div className="flex flex-wrap gap-2 p-2 glass-effect rounded-lg">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <Button
                                            key={tab.id}
                                            variant={activeTab === tab.id ? 'primary' : 'ghost'}
                                            size="sm"
                                            onClick={() => setActiveTab(tab.id as any)}
                                            className="flex items-center gap-2"
                                        >
                                            <Icon className="w-4 h-4" />
                                            {tab.label}
                                        </Button>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Tab Content */}
                        <div className="min-h-[600px]">
                            {/* Experience Tab */}
                            {activeTab === 'experience' && (
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    variants={ANIMATION_VARIANTS.stagger}
                                >
                                    <Card>
                                        <CardHeader>
                                            <h3 className="text-2xl font-bold text-ai-blue flex items-center gap-2">
                                                <Briefcase className="w-6 h-6" />
                                                Professional Experience
                                            </h3>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-8">
                                                {experiences.map((exp, index) => (
                                                    <div key={exp.id} className="relative timeline-item">
                                                        {/* Timeline Line */}
                                                        {index < experiences.length - 1 && (
                                                            <div className="absolute left-8 top-16 w-0.5 h-full bg-gradient-to-b from-ai-blue to-ai-purple opacity-30"></div>
                                                        )}

                                                        <div className="flex gap-6">
                                                            {/* Company Icon */}
                                                            <div className="flex-shrink-0">
                                                                <div className="w-16 h-16 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center">
                                                                    <Building className="w-8 h-8 text-white" />
                                                                </div>
                                                            </div>

                                                            {/* Content */}
                                                            <div className="flex-1">
                                                                <div className="glass-effect p-6 rounded-xl">
                                                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                                                        <div>
                                                                            <h4 className="text-xl font-bold text-white mb-1">
                                                                                {exp.title}
                                                                            </h4>
                                                                            <p className="text-ai-purple font-semibold mb-2">{exp.company}</p>
                                                                        </div>
                                                                        <div className="flex items-center gap-4 text-sm">
                                                                            <div className="flex items-center text-ai-blue">
                                                                                <Calendar className="w-4 h-4 mr-1" />
                                                                                {exp.duration}
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {/* Responsibilities */}
                                                                    <div className="mb-6">
                                                                        <h5 className="font-semibold text-white mb-3">Key Responsibilities:</h5>
                                                                        <ul className="space-y-2">
                                                                            {exp.description.map((desc, i) => (
                                                                                <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                                                                                    <span className="text-ai-blue mt-1">•</span>
                                                                                    {desc}
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>

                                                                    {/* Achievements */}
                                                                    {exp.achievements && exp.achievements.length > 0 && (
                                                                        <div className="mb-6">
                                                                            <h5 className="font-semibold text-ai-blue mb-3">Key Achievements:</h5>
                                                                            <ul className="space-y-2">
                                                                                {exp.achievements.map((achievement, i) => (
                                                                                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                                                                                        <Trophy className="w-4 h-4 text-ai-purple mt-0.5 flex-shrink-0" />
                                                                                        {achievement}
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </div>
                                                                    )}

                                                                    {/* Technologies */}
                                                                    <div>
                                                                        <h5 className="font-semibold text-white mb-3">Technologies Used:</h5>
                                                                        <div className="flex flex-wrap gap-2">
                                                                            {exp.technologies.map((tech) => (
                                                                                <Badge key={tech} variant="outline" size="sm">
                                                                                    {tech}
                                                                                </Badge>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}

                            {/* Achievements Tab */}
                            {activeTab === 'achievements' && (
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    variants={ANIMATION_VARIANTS.stagger}
                                >
                                    <Card>
                                        <CardHeader>
                                            <h3 className="text-2xl font-bold text-ai-blue flex items-center gap-2">
                                                <Trophy className="w-6 h-6" />
                                                Professional Achievements
                                            </h3>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                {achievements.map((achievement) => (
                                                    <motion.div
                                                        key={achievement.id}
                                                        variants={ANIMATION_VARIANTS.scaleIn}
                                                        className="glass-effect p-6 rounded-xl"
                                                    >
                                                        <div className="flex items-start gap-4">
                                                            <div className="flex-shrink-0">
                                                                <div className="w-12 h-12 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center">
                                                                    <Award className="w-6 h-6 text-white" />
                                                                </div>
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="flex items-center justify-between mb-2">
                                                                    <Badge
                                                                        variant="primary"
                                                                        size="sm"
                                                                    >
                                                                        {achievement.category}
                                                                    </Badge>
                                                                    <span className="text-ai-blue text-sm font-semibold">
                                                                        {achievement.date}
                                                                    </span>
                                                                </div>
                                                                <h4 className="font-bold text-white">
                                                                    {achievement.title}
                                                                </h4>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}

                            {/* Certifications Tab */}
                            {activeTab === 'certifications' && (
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    variants={ANIMATION_VARIANTS.stagger}
                                >
                                    <Card>
                                        <CardHeader>
                                            <h3 className="text-2xl font-bold text-ai-blue flex items-center gap-2">
                                                <Shield className="w-6 h-6" />
                                                Professional Certifications
                                            </h3>
                                        </CardHeader>
                                        <CardContent>
                                            <div>
                                                <div className="space-y-4">
                                                    {certifications.map((cert) => (
                                                        <div key={cert.id} className="flex items-center justify-between p-4 bg-ai-dark rounded-lg">
                                                            <div className="flex items-center gap-4">
                                                                <Shield className="w-6 h-6 text-ai-blue" />
                                                                <h5 className="font-semibold text-white">{cert.name}</h5>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}

                            {/* Education Tab */}
                            {activeTab === 'education' && (
                                <motion.div
                                    initial="hidden"
                                    animate="visible"
                                    variants={ANIMATION_VARIANTS.stagger}
                                >
                                    <Card>
                                        <CardHeader>
                                            <h3 className="text-2xl font-bold text-ai-blue flex items-center gap-2">
                                                <GraduationCap className="w-6 h-6" />
                                                Educational Background
                                            </h3>
                                        </CardHeader>
                                        <CardContent>
                                            {education.map((edu) => (
                                                <motion.div
                                                    key={edu.id}
                                                    variants={ANIMATION_VARIANTS.fadeIn}
                                                    className="glass-effect p-6 rounded-xl"
                                                >
                                                    <div className="flex items-start gap-6">
                                                        <div className="flex-shrink-0">
                                                            <div className="w-16 h-16 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center">
                                                                <GraduationCap className="w-8 h-8 text-white" />
                                                            </div>
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                                                <div>
                                                                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                                                                    <p className="text-ai-purple font-semibold mb-2">{edu.institution}</p>
                                                                    {edu.description && (
                                                                        <p className="text-gray-300 text-sm">{edu.description}</p>
                                                                    )}
                                                                </div>
                                                                <div className="text-right">
                                                                    <div className="flex items-center text-ai-blue">
                                                                        <Calendar className="w-4 h-4 mr-1" />
                                                                        {edu.duration}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {edu.relevantCourses && (
                                                                <div>
                                                                    <h5 className="font-semibold text-white mb-3">Relevant Coursework:</h5>
                                                                    <div className="flex flex-wrap gap-2">
                                                                        {edu.relevantCourses.map((course) => (
                                                                            <Badge key={course} variant="outline" size="sm">
                                                                                {course}
                                                                            </Badge>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}