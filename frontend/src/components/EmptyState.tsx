import type { ReactNode } from "react";

interface EmptyStateProps {
    title: string;
    message: string;
    children?: ReactNode; // optional button under the message
}

function EmptyState({ title, message, children }: EmptyStateProps) {
    return (
        <div className="rounded-sm border border-line bg-card px-6 py-14 text-center text-muted">
            <p className="font-display text-xl font-bold text-ink">{title}</p>
            <p className="mt-1">{message}</p>
            {children && <div className="mt-6">{children}</div>}
        </div>
    );
}

export default EmptyState;
