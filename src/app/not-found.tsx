// src/app/not-found.tsx
import React from 'react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-bg flex items-center justify-center px-4">
            <div className="text-center">
                <h1 className="font-display text-6xl font-bold text-accent mb-4">404</h1>
                <h2 className="font-display text-2xl font-semibold text-fg mb-4">Page Not Found</h2>
                <p className="text-muted mb-8 max-w-md mx-auto">
                    Sorry, the page you are looking for doesn&apos;t exist or has been moved.
                </p>
                <Button href="/" size="lg">
                    Return Home
                </Button>
            </div>
        </div>
    );
}
