interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
    return (
        <div role="alert" className="mx-auto max-w-xl rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-display text-xl font-bold text-red-800">We couldn’t find recommendations</p>
            <p className="mt-2 text-red-700">{message}</p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-4 rounded-lg border border-red-300 bg-white px-5 py-2 text-sm font-semibold text-red-800 transition hover:bg-red-100"
                >
                    Try again
                </button>
            )}
        </div>
    );
}

export default ErrorMessage;
