

export default function VideoDialog() {
    return (

        <section className="relative -mt-40 pb-24 px-4">
            <video
                src="/demo.mp4"
                autoPlay
                muted
                loop
                controls
                playsInline
                className="mx-auto w-full max-w-5xl rounded-2xl shadow-2xl object-cover"
            />
        </section>
    )
}
