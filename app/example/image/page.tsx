import Image from "next/image";
export default function Page() {
    return (
        <div>
            <div className="m-2 border p-2">
                <img src="https://img.magnific.com/free-photo/athletic-man-running-black-background_1301-6612.jpg?semt=ais_hybrid&w=740&q=80"/>
            </div>
            <div className="m-2 border p-2">
                <Image
                src="https://thumbs.dreamstime.com/b/monarch-orange-butterfly-bright-summer-flowers-background-blue-foliage-fairy-garden-macro-artistic-image-monarch-167030287.jpg"
                height={300}
                width={300}
                alt="Image"
                />
            </div>
             <div className="m-2 border p-2">
                <img src="/image.png" alt="webp" />
              
                
            </div>
        </div>
    );
}