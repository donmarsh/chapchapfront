import { FeaturedStore } from "@/types/featuredStore";
import FeaturedStoreItem from './FeaturedStoreItem'

export default function FeaturedStoresList({ featuredStores }: { featuredStores: FeaturedStore[] }) {
    if (!featuredStores || featuredStores.length === 0) return null

    return (
        <div className="max-w-[1170px] w-full mx-auto px-2 sm:px-2 xl:px-0">
            {featuredStores.map((it) => (
                        <FeaturedStoreItem key={String(it.id ?? it.title)} item={it as any} />
                    ))}
        </div>
    )
}