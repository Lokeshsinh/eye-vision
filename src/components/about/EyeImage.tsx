import eyeImage from '../../assets/about/eyeImage.png'
function EyeImage() {
    return (
        <div className="mx-auto w-full max-w-[1320px] overflow-hidden rounded-2xl">
            <img
                src={eyeImage}
                alt="EyeVision"
                className="h-auto w-full rounded-2xl object-cover"
            />
        </div>
    );
}

export default EyeImage;