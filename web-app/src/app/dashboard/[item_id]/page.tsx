import MediaModule from "@/components/modules/MediaModule";
import SideModule from "@/components/modules/SideModule";

type Props = {
  params: Promise<{ item_id: string }>;
};

export default async function ItemWorkspacePage({ params }: Props) {
  const { item_id } = await params;

  return (
    // <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
    //   <section className="lg:col-span-7 h-full overflow-y-auto p-4 border-r border-border">
    //     <MediaModule itemId={item_id} mode="segmentation" />
    //   </section>
    //   <aside className="lg:col-span-5 h-full flex flex-col min-h-0">
    //     <SideModule itemId={item_id} mode="chat" />
    //   </aside>
    // </div>
    <div></div>
  );
}