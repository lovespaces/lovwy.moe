import surprising from "../assets/surprising.png";


function MyWorks() {
    return (
        <>
            <div className="flex flex-col justify-between h-[30lvh] md:h-full">
                <p className="underline">my works</p>
                <div className="flex-1 flex flex-col justify-center">
                    <a href="https://hoshii.cc" target="_blank" className="underline font-bold">Hoshii</a>
                    <p className="opacity-50">hoshii.cc / In development</p>
                    <p className="opacity-50 text-base">A Personal Wishlist & Motivation Tracker.</p>
                </div>
                <img src={surprising} alt="myworks_surprising" className="hidden md:inline object-contain pointer-events-none select-none touch-none" />
            </div>
        </>
    );
}

export default MyWorks;
