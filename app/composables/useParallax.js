import gsap from 'gsap';
import { useEventListener, usePreferredReducedMotion } from '@vueuse/core';

export function useParallax(getItems) {
	const motion = usePreferredReducedMotion();

	useEventListener('mousemove', (event) => {
		if (motion.value === 'reduce') {
			return;
		}

		getItems().forEach(([target, resistance]) => {
			gsap.to(target, {
				duration: 0.2,
				overwrite: 'auto',
				x: -((event.clientX - window.innerWidth / 2) / resistance),
				y: -((event.clientY - window.innerHeight / 2) / resistance),
			});
		});
	});
}
