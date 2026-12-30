"use client";

import {
	animate,
	motion,
	useAnimationFrame,
	useMotionValue,
	useReducedMotion,
} from "motion/react";
import {
	type PointerEvent,
	type ReactNode,
	type RefObject,
	useCallback,
	useEffect,
	useRef,
} from "react";
import { trackOnce } from "@/lib/events";

// Tune the feel here
const GRAVITY = 2400; // px/s²
const BOUNCE = 0.55; // energy kept on impact
const MAX_THROW = 2500; // px/s
const HOP = 750; // px/s, on tap
const DROP_FROM = 60; // px above the box where the load drop starts

const clamp = (v: number, min: number, max: number) =>
	Math.min(Math.max(v, min), max);

export function ThrowableMark({
	box,
	children,
}: {
	box: RefObject<HTMLDivElement | null>;
	children: ReactNode;
}) {
	const slot = useRef<HTMLDivElement>(null);
	const reduceMotion = useReducedMotion();

	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const rotate = useMotionValue(0);
	const scaleX = useMotionValue(1);
	const scaleY = useMotionValue(1);
	const scale = useMotionValue(1);
	const opacity = useMotionValue(0);

	const body = useRef({
		mode: "idle" as "idle" | "air" | "held",
		vx: 0,
		vy: 0,
		grabX: 0,
		grabY: 0,
		startX: 0,
		startY: 0,
		lastTime: 0,
		moved: false,
		knocked: false, // false: rests above the title. true: falls to the floor
	});

	// How far the mark can travel from its home slot
	const getBounds = useCallback(() => {
		const el = box.current;
		const home = slot.current;
		if (!el || !home) return null;

		const b = el.getBoundingClientRect();
		const s = home.getBoundingClientRect();
		const minX = b.left + el.clientLeft - s.left;
		const minY = b.top + el.clientTop - s.top;

		return {
			minX,
			minY,
			maxX: minX + el.clientWidth - s.width,
			maxY: minY + el.clientHeight - s.height,
		};
	}, [box]);

	const squash = (speed: number) => {
		const k = Math.min(speed / 4000, 0.35);
		if (k < 0.04) return;
		animate(scaleY, [1 - k, 1 + k / 2, 1], { duration: 0.35 });
		animate(scaleX, [1 + k, 1 - k / 3, 1], { duration: 0.35 });
	};

	// Drop in on load
	useEffect(() => {
		const bounds = getBounds();
		if (!bounds) return;

		if (!reduceMotion) {
			y.set(bounds.minY - DROP_FROM);
			rotate.set(-40);
			Object.assign(body.current, { mode: "air", vx: 0, vy: 0 });
		}
		opacity.set(1);

		const wake = () => {
			if (body.current.mode === "idle") body.current.mode = "air";
		};
		window.addEventListener("resize", wake);
		return () => window.removeEventListener("resize", wake);
	}, [getBounds, reduceMotion, y, rotate, opacity]);

	useAnimationFrame((_, delta) => {
		const s = body.current;
		if (s.mode === "idle") return;

		const dt = Math.min(delta, 32) / 1000;

		if (s.mode === "held") {
			// Swing like a pendulum in the direction of travel
			s.vx *= 0.9;
			const upright = Math.round(rotate.get() / 360) * 360;
			const target = upright + clamp(s.vx * 0.03, -35, 35);
			rotate.set(rotate.get() + (target - rotate.get()) * dt * 12);
			return;
		}

		const bounds = getBounds();
		if (!bounds) return;
		const floor = s.knocked ? bounds.maxY : 0;

		s.vy += GRAVITY * dt;
		let nx = x.get() + s.vx * dt;
		let ny = y.get() + s.vy * dt;
		let angle = rotate.get() + s.vx * dt * 0.8;

		if (nx < bounds.minX || nx > bounds.maxX) {
			nx = clamp(nx, bounds.minX, bounds.maxX);
			squash(Math.abs(s.vx));
			s.vx *= -BOUNCE;
		}

		// Ceiling only stops upward motion, so the load drop can enter from above
		if (ny < bounds.minY && s.vy < 0) {
			ny = bounds.minY;
			s.vy = Math.abs(s.vy) * BOUNCE;
		}

		if (ny >= floor) {
			ny = floor;
			squash(s.vy);
			s.vy = s.vy > 120 ? -s.vy * BOUNCE : 0;
			s.vx *= 0.96;

			// Roll while fast, then settle upright
			if (Math.abs(s.vx) < 80) {
				const upright = Math.round(angle / 360) * 360;
				angle += (upright - angle) * Math.min(dt * 10, 1);

				if (
					s.vy === 0 &&
					Math.abs(s.vx) < 5 &&
					Math.abs(upright - angle) < 0.5
				) {
					angle = upright;
					s.vx = 0;
					s.mode = "idle";
				}
			}
		}

		x.set(nx);
		y.set(ny);
		rotate.set(angle);
	});

	const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.currentTarget.setPointerCapture(e.pointerId);
		trackOnce("easter_egg_triggered", { name: "not_found_mark" });
		Object.assign(body.current, {
			mode: "held",
			vx: 0,
			vy: 0,
			grabX: e.clientX - x.get(),
			grabY: e.clientY - y.get(),
			startX: e.clientX,
			startY: e.clientY,
			lastTime: e.timeStamp,
			moved: false,
		});
		animate(scale, 1.25, { type: "spring", stiffness: 500, damping: 15 });
	};

	const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
		const s = body.current;
		const bounds = getBounds();
		if (s.mode !== "held" || !bounds) return;

		if (Math.hypot(e.clientX - s.startX, e.clientY - s.startY) > 4) {
			s.moved = true;
		}

		const nx = clamp(e.clientX - s.grabX, bounds.minX, bounds.maxX);
		const ny = clamp(e.clientY - s.grabY, bounds.minY, bounds.maxY);
		const dt = Math.max(e.timeStamp - s.lastTime, 8) / 1000;

		// Smoothed velocity, so one jittery event doesn't decide the throw
		s.vx = s.vx * 0.3 + ((nx - x.get()) / dt) * 0.7;
		s.vy = s.vy * 0.3 + ((ny - y.get()) / dt) * 0.7;
		s.lastTime = e.timeStamp;

		x.set(nx);
		y.set(ny);
	};

	const release = (e: PointerEvent<HTMLDivElement>) => {
		const s = body.current;
		if (s.mode !== "held") return;
		s.knocked = true; // any tap or drag knocks it off its perch
		animate(scale, 1, { type: "spring", stiffness: 500, damping: 15 });

		if (reduceMotion) {
			s.mode = "idle";
			return;
		}

		if (!s.moved) {
			// A tap makes it hop
			s.vx = (Math.random() - 0.5) * 300;
			s.vy = -HOP;
		} else if (e.timeStamp - s.lastTime > 80) {
			// Held still before letting go: just drop
			s.vx = 0;
			s.vy = 0;
		} else {
			s.vx = clamp(s.vx, -MAX_THROW, MAX_THROW);
			s.vy = clamp(s.vy, -MAX_THROW, MAX_THROW);
		}
		s.mode = "air";
	};

	return (
		<div ref={slot} className="mb-3 size-10">
			<motion.div
				aria-hidden
				className="relative z-10 size-10 cursor-grab touch-none select-none active:cursor-grabbing"
				style={{ x, y, scaleX, scaleY, opacity, originY: 1 }}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={release}
				onPointerCancel={release}
			>
				<motion.div style={{ rotate, scale }}>{children}</motion.div>
			</motion.div>
		</div>
	);
}
