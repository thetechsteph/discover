interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
    return (
        <div role="alert" className="max-w-xl rounded-sm border border-line border-l-4 border-l-red-700 bg-paper px-6 py-5">
            <p className="font-display text-xl font-bold">We couldn’t find recommendations</p>
            <p className="mt-1 text-muted">{message}</p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-4 rounded-sm border border-ink px-4 py-2 font-display text-sm font-bold uppercase tracking-wider transition hover:bg-ink hover:text-paper"
                >
                    Try again
                </button>
            )}
        </div>
    );
}

export default ErrorMessage;
