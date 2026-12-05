// Grey placeholder cards shown while recommendations are loading.
function MovieGridSkeleton() {
    return (
        <div className="grid animate-pulse grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="overflow-hidden rounded-xl border border-yellow-100 bg-white">
                    <div className="aspect-[2/3] bg-yellow-100" />
                    <div className="space-y-3 p-4">
                        <div className="h-4 w-3/4 rounded bg-neutral-200" />
                        <div className="h-3 w-1/3 rounded bg-neutral-100" />
                        <div className="h-3 w-full rounded bg-neutral-100" />
                        <div className="h-3 w-2/3 rounded bg-neutral-100" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MovieGridSkeleton;
