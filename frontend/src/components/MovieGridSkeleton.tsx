// Grey placeholder cards shown while recommendations are loading.
function MovieGridSkeleton() {
    return (
        <div className="grid animate-pulse grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="space-y-3">
                    <div className="aspect-[2/3] rounded-sm bg-line" />
                    <div className="h-4 w-3/4 rounded-sm bg-line" />
                    <div className="h-3 w-1/2 rounded-sm bg-line/70" />
                    <div className="h-3 w-full rounded-sm bg-line/70" />
                </div>
            ))}
        </div>
    );
}

export default MovieGridSkeleton;
