// src/components/sections/Projects.tsx
'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Github,
    ExternalLink,
    Eye,
    BarChart3,
    Award,
    X
} from 'lucide-react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/legacy/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/legacy/Button';
import { Modal } from '@/components/ui/Modal';
import { projects, projectCategories, projectFilterCategories, portfolioStats } from '@/data/projects';
import { ANIMATION_VARIANTS } from '@/lib/constants';
import { Project } from '@/types';

type ProjectTab = 'overview' | 'metrics';

function ProjectDetailModal({ project, onClose, activeTab, setActiveTab }: {
    project: Project;
    onClose: () => void;
    activeTab: ProjectTab;
    setActiveTab: (tab: ProjectTab) => void;
}) {
    // Only show the Results tab when the project has resume-backed metrics.
    const tabs = [
        { id: 'overview', label: 'Overview', icon: Eye },
        ...(project.metrics ? [{ id: 'metrics', label: 'Results', icon: BarChart3 }] : [])
    ];

    return (
        <Modal isOpen={!!project} onClose={onClose} size="xl">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">{project.title}</h2>
                        <div className="flex items-center gap-3 mb-4">
                            <Badge variant="primary">{project.category}</Badge>
                            {project.featured && (
                                <Badge variant="secondary" className="flex items-center gap-1">
                                    <Award className="w-3 h-3" />
                                    Featured
                                </Badge>
                            )}
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                {/* Tab Navigation */}
                <div className="flex gap-2 p-1 bg-ai-dark rounded-lg">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <Button
                                key={tab.id}
                                variant={activeTab === tab.id ? 'primary' : 'ghost'}
                                size="sm"
                                onClick={() => setActiveTab(tab.id as ProjectTab)}
                                className="flex items-center gap-2 flex-1"
                            >
                                <Icon className="w-4 h-4" />
                                {tab.label}
                            </Button>
                        );
                    })}
                </div>

                {/* Tab Content */}
                <div className="min-h-[400px]">
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-3">Project Overview</h3>
                                <p className="text-gray-300 leading-relaxed mb-4">
                                    {project.longDescription || project.description}
                                </p>
                            </div>

                            {project.highlights && (
                                <div>
                                    <h4 className="text-md font-semibold text-ai-purple mb-3">Key Contributions</h4>
                                    <ul className="space-y-2">
                                        {project.highlights.map((highlight, index) => (
                                            <li key={index} className="flex items-start gap-2 text-gray-300">
                                                <span className="text-ai-purple mt-1">•</span>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div>
                                <h4 className="text-md font-semibold text-white mb-3">Technology Stack</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <Badge key={tech} variant="outline" size="sm">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'metrics' && project.metrics && (
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Results</h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {project.metrics.map((metric) => (
                                    <div key={metric.label} className="text-center p-4 bg-ai-dark rounded-lg metric-glow">
                                        <BarChart3 className="w-6 h-6 text-ai-blue mx-auto mb-2" />
                                        <div className="text-lg font-bold text-white mb-1">{metric.value}</div>
                                        <div className="text-xs text-gray-400">{metric.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-600">
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                            <Button variant="outline" className="w-full flex items-center gap-2">
                                <Github className="w-4 h-4" />
                                View Code
                            </Button>
                        </a>
                    )}
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                            <Button variant="primary" className="w-full flex items-center gap-2">
                                <ExternalLink className="w-4 h-4" />
                                Live Demo
                            </Button>
                        </a>
                    )}
                </div>
            </div>
        </Modal>
    );
}

export function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [activeTab, setActiveTab] = useState<ProjectTab>('overview');

    // Filter projects based on active filter
    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') {
            return projects;
        }
        return projects.filter(project => project.category === activeFilter);
    }, [activeFilter]);

    return (
        <section id="projects" className="py-20 bg-ai-dark">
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
                        Featured Projects
                    </motion.h2>
                    <motion.p
                        variants={ANIMATION_VARIANTS.fadeIn}
                        className="text-xl text-gray-300 max-w-4xl mx-auto mb-8"
                    >
                        Work projects from Accenture and TO THE NEW, plus open-source projects on GitHub.
                    </motion.p>

                    {/* Portfolio Stats */}
                    <motion.div
                        variants={ANIMATION_VARIANTS.fadeIn}
                        className="grid grid-cols-3 gap-4 max-w-2xl mx-auto"
                    >
                        <div className="text-center">
                            <div className="text-2xl font-bold text-ai-blue">{portfolioStats.totalProjects}</div>
                            <div className="text-sm text-gray-400">Total Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-ai-purple">{portfolioStats.workProjects}</div>
                            <div className="text-sm text-gray-400">Work Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-ai-blue">{portfolioStats.openSourceProjects}</div>
                            <div className="text-sm text-gray-400">Open Source</div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Enhanced Filter Buttons */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={ANIMATION_VARIANTS.fadeIn}
                    className="mb-12"
                >
                    <div className="flex flex-wrap justify-center gap-3">
                        {projectFilterCategories.map((category) => (
                            <Button
                                key={category}
                                variant={activeFilter === category ? 'primary' : 'ghost'}
                                size="sm"
                                onClick={() => setActiveFilter(category)}
                                className="relative"
                            >
                                {category}
                                {category !== 'All' && (
                                    <span className="ml-2 text-xs opacity-60">
                                        ({projects.filter(p => p.category === category).length})
                                    </span>
                                )}
                            </Button>
                        ))}
                    </div>
                    <p className="text-center text-gray-400 text-sm mt-4">
                        {projectCategories[activeFilter]}
                    </p>
                </motion.div>

                {/* Enhanced Projects Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeFilter}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={ANIMATION_VARIANTS.stagger}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.length > 0 ? (
                            filteredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    variants={ANIMATION_VARIANTS.scaleIn}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.3 }}
                                    className="project-card-enhanced"
                                >
                                    <Card className="h-full flex flex-col group cursor-pointer relative overflow-hidden">
                                        {/* Featured badge */}
                                        {project.featured && (
                                            <div className="absolute top-4 right-4 z-10">
                                                <Badge variant="secondary" className="flex items-center gap-1">
                                                    <Award className="w-3 h-3" />
                                                    Featured
                                                </Badge>
                                            </div>
                                        )}

                                        <CardHeader>
                                            <div className="mb-4">
                                                <Badge
                                                    variant={project.category.includes('Multi') || project.category.includes('Enterprise') ? 'primary' : 'outline'}
                                                >
                                                    {project.category}
                                                </Badge>
                                            </div>
                                            <h3 className="text-xl font-bold mb-1 text-ai-blue group-hover:text-ai-purple transition-colors duration-200">
                                                {project.title}
                                            </h3>
                                            <p className="text-sm text-gray-400 mb-2">{project.organization}</p>
                                        </CardHeader>

                                        <CardContent className="flex-grow">
                                            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                                                {project.description}
                                            </p>

                                            {/* Quick Metrics */}
                                            {project.metrics && (
                                                <div className="grid grid-cols-2 gap-2 mb-4">
                                                    {project.metrics.slice(0, 2).map((metric) => (
                                                        <div key={metric.label} className="text-center p-2 bg-ai-dark rounded transition-all duration-200 hover:bg-opacity-80">
                                                            <div className="text-xs font-bold text-ai-blue">{metric.value}</div>
                                                            <div className="text-xs text-gray-400">
                                                                {metric.label}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.slice(0, 3).map((tech) => (
                                                    <Badge key={tech} variant="outline" size="sm">
                                                        {tech}
                                                    </Badge>
                                                ))}
                                                {project.technologies.length > 3 && (
                                                    <Badge variant="outline" size="sm">
                                                        +{project.technologies.length - 3}
                                                    </Badge>
                                                )}
                                            </div>
                                        </CardContent>

                                        <CardFooter>
                                            <div className="flex gap-2 w-full">
                                                <Button
                                                    variant="primary"
                                                    size="sm"
                                                    onClick={() => setSelectedProject(project)}
                                                    className="flex-1"
                                                >
                                                    <Eye className="w-4 h-4 mr-2" />
                                                    Details
                                                </Button>
                                                {project.githubUrl && (
                                                    <a
                                                        href={project.githubUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <Button variant="ghost" size="sm">
                                                            <Github className="w-4 h-4" />
                                                        </Button>
                                                    </a>
                                                )}
                                                {project.liveUrl && (
                                                    <a
                                                        href={project.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <Button variant="outline" size="sm">
                                                            <ExternalLink className="w-4 h-4" />
                                                        </Button>
                                                    </a>
                                                )}
                                            </div>
                                        </CardFooter>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12">
                                <p className="text-gray-400 text-lg mb-4">
                                    No projects found for &quot;{activeFilter}&quot;
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => setActiveFilter('All')}
                                >
                                    View All Projects
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

            </div>

            {/* Project Detail Modal */}
            {selectedProject && (
                <ProjectDetailModal
                    project={selectedProject}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    onClose={() => {
                        setSelectedProject(null);
                        setActiveTab('overview');
                    }}
                />
            )}
        </section>
    );
}