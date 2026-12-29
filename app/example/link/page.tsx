import Link from "next/link";


export default function Page() {
    return (
        <div>
            <a href="/example/image" className="m-2 border">Go to Image page</a>
            <Link href="/example/image" className="m-2 border">Go To Image Page</Link>
        </div>
    );
}