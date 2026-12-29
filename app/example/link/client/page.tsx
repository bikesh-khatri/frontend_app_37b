"use client";  //client side page/component csr
//CSR -> when user interaction/events,states,books,browser api(localstorage), ..etc
//easy way to spot hooks -> "use" prifix in function
import { useRouter } from "next/navigation";
export default function Page() {
    const router= useRouter();
    const handleClick=()=>{
        //logic
        router.push('/example/image');
    }
    return (
        <div>
            <button onClick={handleClick} className="m-2 border">Go to Image Page</button> 
        </div>
    );
}