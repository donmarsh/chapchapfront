import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { Store } from '@/types/store';


type Props = {
	stores: Store[];
	visible?: number; // how many items visible at once on large screens
	autoplay?: boolean;
	autoplayInterval?: number; // ms
	pauseOnHover?: boolean;
};

export default function StoresCarousel({ stores, visible = 4, autoplay = false, autoplayInterval = 4000, pauseOnHover = true }: Props) {
	const scrollerRef = useRef<HTMLDivElement | null>(null);
	const [isHovered, setIsHovered] = useState(false);

	const scrollBy = (dir: 'left' | 'right') => {
		const el = scrollerRef.current;
		if (!el) return;
		const itemWidth = el.querySelector('.store-card')?.clientWidth || 220;
		const gap = 12;
		const distance = (itemWidth + gap) * visible;
		el.scrollBy({ left: dir === 'right' ? distance : -distance, behavior: 'smooth' });
	};

		// autoplay effect
		useEffect(() => {
			if (!autoplay) return;
			let timer: number | undefined;
			const el = scrollerRef.current;

				const tick = () => {
					if (!el) return;
					// if near end, reset to start
					const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 10;
					if (nearEnd) {
						el.scrollTo({ left: 0, behavior: 'smooth' });
					} else {
						const itemWidth = el.querySelector('.store-card')?.clientWidth || 220;
						const gap = 12;
						const distance = (itemWidth + gap) * visible;
						el.scrollBy({ left: distance, behavior: 'smooth' });
					}
				};

			if (pauseOnHover && isHovered) return; // don't start while hovered

			timer = window.setInterval(tick, autoplayInterval);
			return () => {
				if (timer) window.clearInterval(timer);
			};
		}, [autoplay, autoplayInterval, pauseOnHover, isHovered, visible]);

		if (!stores || stores.length === 0) return null;

	return (
		<div className="stores-carousel">
			<div className="flex items-center justify-between mb-3">
				<h3 className="text-lg font-semibold">Featured Stores</h3>
				<div className="flex gap-2">
					<button onClick={() => scrollBy('left')} className="px-3 py-1 border rounded">Prev</button>
					<button onClick={() => scrollBy('right')} className="px-3 py-1 border rounded">Next</button>
				</div>
			</div>

					<div
						ref={scrollerRef}
						className="flex overflow-x-auto gap-3 py-2"
						style={{ scrollBehavior: 'smooth' }}
						onMouseEnter={() => pauseOnHover && setIsHovered(true)}
						onMouseLeave={() => pauseOnHover && setIsHovered(false)}
						onTouchStart={() => pauseOnHover && setIsHovered(true)}
						onTouchEnd={() => pauseOnHover && setIsHovered(false)}
					>
				{stores.map(store => (
					<div key={store.id} className="store-card" style={{ minWidth: 220, borderRadius: 8, overflow: 'hidden', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
						<div style={{ height: 140, background: '#f4f4f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
											{store.logoUrl ? (
												<Image src={store.logoUrl} alt={store.name} width={220} height={140} style={{ objectFit: 'cover' }} />
											) : (
												<div className="text-gray-500">No image</div>
											)}
						</div>
						<div style={{ padding: 12 }}>
							<div className="text-sm font-medium">{store.name}</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

