export const instant =false;
type PageProps={
    params: Promise<{id?:string[]}>;
}
export default async function Page({
    params
}: PageProps){
    const {id} = await params;
    const full= id?.join("/");

    return (
        <div>
            [[...id]]wala page: {full}
        </div>
    );
}