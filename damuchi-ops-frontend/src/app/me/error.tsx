"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
    return (
        <div className="mx-auto max-w-md py-16 text-center">
            <h1 className="text-lg font-semibold">Something went wrong</h1>
            <p className="mt-2 text-sm text-muted-foreground">
                We couldn&apos;t show this page. Please try again, or contact us if it keeps happening.
            </p>
            <button
                type="button"
                onClick={reset}
                className="mt-5 h-10 rounded-xl border px-4 text-sm font-semibold"
            >
                Try again
            </button>
        </div>
    );
}