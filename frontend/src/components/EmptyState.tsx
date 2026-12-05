import type { ReactNode } from "react";

interface EmptyStateProps {
    title: string;
    message: string;
    children?: ReactNode; // optional button or link under the message
}

function EmptyState({ title, message, children }: EmptyStateProps) {
    return (
        <div className="mx-auto max-w-xl rounded-xl border border-dashed border-yellow-300 bg-white px-6 py-12 text-center">
            <p className="font-display text-2xl font-bold">{title}</p>
            <p className="mt-2 text-neutral-500">{message}</p>
            {children && <div className="mt-6">{children}</div>}
        </div>
    );
}

export default EmptyState;
