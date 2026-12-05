function NavBar(){
    return(
        <nav className="flex items-center justify-between px-8 md:px-16 py-6 border-b border-neutral-200 ">
            <a href ="/" className ="text-2x1 font-bold tracking-tight">
            Discover <span className="text-yellow-600">.</span>
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm text-neutral-500 ">
                <a href="/" className="hover:text-yellow-600">Home</a>
                <a href="/"  className="hover:text-yellow-600" >Explore</a>
                <a href="/" className="hover:text-yellow-600" >Watchlist</a>
            </div>
        </nav>
    );
}

export default NavBar;