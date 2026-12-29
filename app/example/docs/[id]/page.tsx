export const instant =false; //suspense(later)
export default async function Page({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return (
        <div>
            [id] wala page ma: {id}
        </div>
    );
}