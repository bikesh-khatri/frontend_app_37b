export const instant = false;
export default async function Page(
    { searchParams }
    : 
    { searchParams: Promise<{ download?: string ,page: string, size?: string}> }
) {
    const { download,page,size } = await searchParams;
    return (
        <div>
            Query page : {download}
            Page:{page}
            Size:{size}
        </div>
    );
}