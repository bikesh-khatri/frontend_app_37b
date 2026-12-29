"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

 //implicity server
export async function action(){
    revalidatePath('/example/link');// reload data
    redirect('/example/link');
}
export default async function Page() {
    return (
        <div>
            <form action={action}>
                <button type="submit" className ="m-2 border">Submit</button>
            </form>
        </div>
    );
}