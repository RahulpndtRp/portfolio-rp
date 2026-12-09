// src/app/error.tsx
'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="min-h-screen bg-bg flex items-center justify-center px-4">
            <div className="text-center">
                <h1 className="font-display text-4xl font-bold text-fg mb-4">Something went wrong!</h1>
                <p className="text-muted mb-8 max-w-md mx-auto">
                    An unexpected error occurred. Please try again.
                </p>
                <div className="space-x-4">
                    <Button onClick={reset}>
                        Try Again
                    </Button>
                    <Button variant="secondary" href="/">
                        Go Home
                    </Button>
                </div>
            </div>
        </div>
    );
}