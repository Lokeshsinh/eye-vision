import React from "react";

interface VideoProps {
    src: string;
}

const RepeatVideo: React.FC<VideoProps> = ({ src }) => {
    return (
        <div className="w-full flex justify-center items-center">
            <video
                src={src}
                autoPlay
                loop
                muted
                playsInline
                className="
                    w-full
                    max-w-[600px]
                    h-[350px]
                    sm:h-[400px]
                    md:h-[450px]
                    lg:h-[500px]
                    object-cover
                    rounded-2xl
                "
            />
        </div>
    );
};

export default RepeatVideo;