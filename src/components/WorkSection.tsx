"use client";
import React, { forwardRef } from "react";
import data from '../data/portfolio.json'
import WorkCard from './WorkCard'

interface Project {
    id: number;
    title: string;
    description: string;
    image?: string;
    url?: string;
    tags?: string[];
}

const WorkSection = forwardRef<HTMLDivElement>((props, ref) => {
    return (
        <div className="gsap-fade-in min-h-screen" ref={ref} id="projects">
            <div className="container mx-auto px-4 py-16">
            <h2 className="section-heading font-space-grotesk">Work.</h2>
            <div className='grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 gap-6'>
                    {data.projects.map((project, index) => (
                        <WorkCard
                            key={project.id}
                            img={project.imageSrc}
                            name={project.title}
                            description={project.description}
                            url={project.url}
                        />
                    ))}
                </div>      </div>
        </div>
    );
});

WorkSection.displayName = "WorkSection";

export default WorkSection;
