import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import StoreItem from '@/components/Store'
import { Store } from '@/types/store'



type FeaturedStore = {
	id?: string | number
	title: string
	image_url?: string
	stores: Store[]
}

export default function FeaturedStoreItem({ item }: { item: FeaturedStore }) {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const [pageCount, setPageCount] = useState(1)
	const [activePage, setActivePage] = useState(0)

	// paused state for autoplay (hover or user scroll)
	const pausedRef = useRef<boolean>(false)
	const resumeTimeoutRef = useRef<number | null>(null)
	// compute pages based on visible width
	const recomputePages = () => {
		const el = containerRef.current
		if (!el) return
		const clientWidth = el.clientWidth || 1
		const scrollWidth = el.scrollWidth || 0
		const pages = Math.max(1, Math.ceil(scrollWidth / clientWidth))
		setPageCount(pages)
		// clamp active page
		setActivePage((p) => Math.min(p, pages - 1))
	}

	useEffect(() => {
		recomputePages()
		const el = containerRef.current
		if (!el) return

		let raf = 0
		// when user scrolls, pause autoplay and resume after quiet period
		const onScroll = () => {
			// pause autoplay
			pausedRef.current = true
			if (resumeTimeoutRef.current) {
				window.clearTimeout(resumeTimeoutRef.current)
				resumeTimeoutRef.current = null
			}
			// update active page on rAF
			cancelAnimationFrame(raf)
			raf = requestAnimationFrame(() => {
				const clientWidth = el.clientWidth || 1
				const scrollLeft = el.scrollLeft || 0
				const page = Math.round(scrollLeft / clientWidth)
				setActivePage(page)
			})
			// resume autoplay after 3s of no scroll
			resumeTimeoutRef.current = window.setTimeout(() => {
				pausedRef.current = false
				resumeTimeoutRef.current = null
			}, 3000)
		}

		el.addEventListener('scroll', onScroll, { passive: true })

		// pause on mouse enter, resume on leave
		const onMouseEnter = () => {
			pausedRef.current = true
			if (resumeTimeoutRef.current) {
				window.clearTimeout(resumeTimeoutRef.current)
				resumeTimeoutRef.current = null
			}
		}
		const onMouseLeave = () => {
			// resume after short delay so user isn't annoyed by immediate jump
			resumeTimeoutRef.current = window.setTimeout(() => {
				pausedRef.current = false
				resumeTimeoutRef.current = null
			}, 3000)
		}

		el.addEventListener('mouseenter', onMouseEnter)
		el.addEventListener('mouseleave', onMouseLeave)

		// ResizeObserver to recompute page count
		const ro = new ResizeObserver(() => recomputePages())
		ro.observe(el)

		// also recompute when images load/children change
		const imgObserver = new MutationObserver(() => recomputePages())
		imgObserver.observe(el, { childList: true, subtree: true })

		// initial compute
		recomputePages()



		return () => {
			el.removeEventListener('scroll', onScroll)
			el.removeEventListener('mouseenter', onMouseEnter)
			el.removeEventListener('mouseleave', onMouseLeave)
			ro.disconnect()
			imgObserver.disconnect()
			cancelAnimationFrame(raf)
			if (resumeTimeoutRef.current) {
				window.clearTimeout(resumeTimeoutRef.current)
				resumeTimeoutRef.current = null
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [item.stores.length])

	const goToPage = (index: number) => {
		const el = containerRef.current
		if (!el) return
		const clientWidth = el.clientWidth || 1
		// use smooth scrolling for programmatic navigation
		el.scrollTo({ left: index * clientWidth, behavior: 'smooth' })
		setActivePage(index)
	}

	const goPrev = () => {
		const el = containerRef.current
		if (!el) return
		const clientWidth = el.clientWidth || 1
		el.scrollBy({ left: -clientWidth, behavior: 'smooth' })
	}

	const goNext = () => {
		const el = containerRef.current
		if (!el) return
		const clientWidth = el.clientWidth || 1
		el.scrollBy({ left: clientWidth, behavior: 'smooth' })
	}

	// autoplay refs to keep latest values inside interval closure
	const pageRef = useRef<number>(pageCount)
	const activePageRef = useRef<number>(activePage)

	useEffect(() => {
		pageRef.current = pageCount
	}, [pageCount])

	useEffect(() => {
		activePageRef.current = activePage
	}, [activePage])

	// autoplay: advance every 3000ms
	useEffect(() => {
		if (pageCount <= 1) return
		const id = setInterval(() => {
			if (pausedRef.current) return
			// compute next page (wrap)
			const next = (activePageRef.current + 1) % Math.max(1, pageRef.current)
			goToPage(next)
		}, 3000)

		return () => clearInterval(id)
		// reset when pageCount or stores change
	}, [pageCount, item.stores.length])

	return (
		<section className="w-full mt-4">
			{/* Title block above image and stores */}
			<div className="mb-4">
				<h2 className="text-2xl font-extrabold text-gray-700">{item.title}</h2>
			</div>
			<div className="flex flex-col sm:flex-row items-start gap-6">
				{/* Left: image - on mobile this will be full width above the stores */}
				<div className="block w-full sm:w-1/3 lg:w-1/4 flex-none">
					<div className="relative">
						{/* Image container - title placed inside this container above the image */}
						<div className="rounded overflow-hidden bg-white">
							{/* Title inside the same block as the image */}
							
							<div className="relative h-56 sm:h-72 lg:h-80 w-full bg-gray-50 shadow-md overflow-hidden mb-4">
								{item.image_url ? (
									<Image
										src={item.image_url}
										alt={item.title}
										width={573}
										height={543}
										sizes="(min-width: 1100px) 573px, (min-width: 750px) calc((100vw - 130px) / 2), calc((100vw - 50px) / 2)"
										loading="lazy"
										className="object-cover w-full h-full"
									/>
								) : (
									<div className="h-full w-full flex items-center justify-center text-gray-400">No image</div>
								)}
							</div>
						</div>

						{/* title moved into the image container above */}
					</div>
				</div>

				{/* Right: horizontal list of stores */}
				<div className="flex-1 min-w-0">

					<div className="relative">
						<div
							ref={containerRef}
							className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide scroll-snap-x max-w-full"
							style={{ WebkitOverflowScrolling: 'touch', scrollSnapType: 'x mandatory' }}
						>
							{item.stores && item.stores.length > 0 ? (
								item.stores.map((s) => (
									<div key={s.id} style={{ scrollSnapAlign: 'start' }} className="min-w-[50%] sm:min-w-[16rem]">
										<StoreItem  store={s} />
									</div>
								))
							) : (
								<div className="text-gray-500">No stores available</div>
							)}
						</div>

							{/* chevrons (prev / next) overlayed on the scroll container */}
							{pageCount > 1 && (
								<>
									<button
										onClick={goPrev}
										aria-label="Previous page"
										className={`absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 shadow focus:outline-none ${
											activePage === 0 ? 'opacity-50 pointer-events-none' : 'opacity-100'
										}`}
									>
										{/* left chevron */}
										<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
										</svg>
									</button>

									<button
										onClick={goNext}
										aria-label="Next page"
										className={`absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/90 shadow focus:outline-none ${
											activePage >= pageCount - 1 ? 'opacity-50 pointer-events-none' : 'opacity-100'
										}`}
									>
										{/* right chevron */}
										<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
										</svg>
									</button>
								</>
							)}

							{/* dots indicator below the list */}
							{pageCount > 1 && (
								<div className="mt-4 flex items-center justify-center">
									<div className="flex gap-2">
										{Array.from({ length: pageCount }).map((_, i) => (
											<button
												key={i}
												onClick={() => goToPage(i)}
												aria-label={`Go to page ${i + 1}`}
												className={`w-3 h-3 rounded-full transition-colors duration-200 focus:outline-none ${
													i === activePage ? 'bg-orange' : 'bg-gray'
												}`}
											/>
										))}
									</div>
								</div>
							)}
					</div>
				</div>
			</div>
		</section>
	)
}

