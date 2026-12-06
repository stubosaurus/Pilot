GUIDES['ap-phys1'] = String.raw`
AP Physics 1 is an algebra-based course in mechanics. The exam tests whether you can **reason** with physics, not just plug numbers into equations: draw the right diagram, choose the right principle (forces, energy, or momentum), and explain *why* a quantity changes. This guide covers all eight units of the current Course and Exam Description (CED), including fluids. Each unit has the core models, worked examples, the traps graders see every year, and self-test questions.

# How the exam works

| Section | Questions | Time | Share of score |
|---|---|---|---|
| I: Multiple choice | 40 | 80 min | 50% |
| II: Free response | 4 | 100 min | 50% |

The four free-response questions are always:
1. **Mathematical Routines** (10 pts): solve symbolically and numerically, then explain.
2. **Translation Between Representations** (12 pts): connect a free-body diagram or energy bar chart, the equations, and a graph.
3. **Experimental Design and Analysis** (10 pts): plan a procedure, linearize data, and find a quantity from a slope.
4. **Qualitative/Quantitative Translation** (8 pts): a written argument in paragraphs, backed by an equation-based derivation.

A calculator and an equation sheet are allowed on both sections. Use g = 9.8 m/s² (10 m/s² is often accepted when the problem says so).

| Unit | Exam weight |
|---|---|
| 1 Kinematics | 10–15% |
| 2 Force and Translational Dynamics | 18–23% |
| 3 Work, Energy, and Power | 18–23% |
| 4 Linear Momentum | 10–15% |
| 5 Torque and Rotational Dynamics | 10–15% |
| 6 Energy and Momentum of Rotating Systems | 5–8% |
| 7 Oscillations | 5–8% |
| 8 Fluids | 10–15% |

> [!tip] Choosing a principle
> - Asked about **time** or **acceleration**? Use kinematics or Newton's laws.
> - Asked about **speed at a position**, heights, or springs, with no time given? Use **energy**.
> - **Collisions, explosions**, or objects pushing apart? Use **momentum**.
> - Anything **spinning**? Use the rotational versions of the same three tools.

# Unit 1 — Kinematics

## Describing motion
- **Position** x; **displacement** Δx = x_f − x_i, a vector. **Distance** is the total path length, a scalar.
- **Velocity** v = Δx/Δt is a vector; **speed** is its magnitude.
- **Acceleration** a = Δv/Δt. An object **speeds up** when v and a point the **same** way and **slows down** when they point opposite ways.
- **Frame of reference**: velocities add as vectors. The velocity of A relative to the ground = (A relative to B) + (B relative to the ground).

## Graphs
| Graph | Slope gives | Area under it gives |
|---|---|---|
| x vs t | Velocity | — |
| v vs t | Acceleration | **Displacement** |
| a vs t | — | **Change in velocity** |

- A curved x–t graph means the object is accelerating.
- A straight-line v–t graph means constant acceleration.

> [!warn] Pitfall: the top of the flight
> At the **top of a vertical toss**, v = 0 but **a = −g**, not zero. Acceleration describes how velocity is *changing*, and gravity is still acting.

## Constant-acceleration equations
These hold only when a is constant:
- v = v₀ + at
- x = x₀ + v₀t + ½at²
- v² = v₀² + 2a(x − x₀)

> [!example] Braking distance
> A car moving at 20 m/s brakes at −4.0 m/s². How far does it travel before stopping?
>
> 0 = 20² + 2(−4.0)Δx, so **Δx = 50 m**. Doubling the initial speed **quadruples** the stopping distance (Δx ∝ v₀²).

## Free fall and projectiles
- Free fall: a = g = 9.8 m/s² downward, whatever the object's mass (ignoring air resistance).
- **Projectile motion**: the horizontal and vertical motions are **independent**.
  - Horizontal: a_x = 0, so v_x is **constant**.
  - Vertical: a_y = −g.
  - The **time** of flight is set by the **vertical** motion.
- A ball launched horizontally and a ball dropped from the same height **land at the same time**.
- On level ground, **range** is greatest at 45°. Complementary angles (30° and 60°) give the same range.

> [!example] Projectile launched at an angle
> A ball is kicked at 20 m/s at 30° above level ground (g = 10 m/s²).
>
> 1. Components: v_x = 20 cos 30° = 17.3 m/s; v_y = 20 sin 30° = 10 m/s.
> 2. Time to the peak: 10/10 = 1.0 s, so the total flight time is **2.0 s**.
> 3. Range: 17.3 × 2.0 = **34.6 m**.
> 4. Maximum height: v_y²/2g = 100/20 = **5.0 m**.

??? Two balls are thrown off a cliff with the same speed, one straight up and one straight down. Which hits the ground faster?
: They hit with the **same speed**. The ball thrown up returns to the launch point at the same speed, moving down, and then repeats the motion of the other ball. (This follows from v² = v₀² + 2aΔy.)

??? What does the area under an acceleration–time graph tell you?
: The change in velocity, Δv.

# Unit 2 — Force and Translational Dynamics

## Systems and center of mass
- A **system** is whatever you choose to analyze. Forces from outside it are **external**; internal forces cancel in pairs.
- The **center of mass** moves as if all the system's mass were there and all the external forces acted on it: x_cm = Σmᵢxᵢ/Σmᵢ.
- **Internal forces cannot change the motion of the center of mass.**

## Newton's laws
1. **First law (inertia)**: if the net force is zero, the velocity is constant, which includes staying at rest.
2. **Second law**: **ΣF = ma**, applied separately along each axis.
3. **Third law**: forces come in **pairs**, equal in size and opposite in direction, acting on **different objects**. They are the same type of force.

> [!warn] Pitfall: third-law pairs versus balanced forces
> The normal force and gravity on a book resting on a table are **not** a third-law pair. They act on the *same* object, and they are equal only because the book is not accelerating. The third-law partner of Earth pulling on the book is **the book pulling on Earth**.

## Free-body diagrams (FBDs)
- Draw the object as a dot. Draw **only forces acting on it**, each starting at the dot.
- Label each force by type: F_g (gravity), F_N (normal), F_T (tension), f (friction), F_s (spring).
- **Never** draw "ma" or "net force" as an arrow.

## Common forces
- **Weight**: F_g = mg. Near Earth's surface, g = 9.8 N/kg.
- **Normal force**: perpendicular to the surface. It is **not always mg**: on an incline, F_N = mg cos θ; in an elevator accelerating up, F_N = m(g + a).
- **Tension**: pulls along a rope. In an ideal (massless) rope over a frictionless pulley, the tension is the same throughout.
- **Friction**:
  - **Kinetic**: f_k = μ_kF_N, opposite to the sliding motion.
  - **Static**: f_s ≤ μ_sF_N. It takes **whatever value** is needed, up to that maximum.
  - μ_s > μ_k, which is why a heavy box is hard to start moving.
- **Spring force (Hooke's law)**: F_s = −kx. It is a restoring force.
- **Universal gravitation**: F = Gm₁m₂/r²; g = GM/r². Doubling the distance gives **¼** the force.

> [!example] Atwood machine
> Masses of 3.0 kg and 1.0 kg hang over a pulley (g = 10).
>
> Treat both masses as one system: a = (m₁ − m₂)g/(m₁ + m₂) = (2)(10)/4 = **5.0 m/s²**.
> Tension from the 1 kg mass: T − 10 = 1(5), so **T = 15 N**.

> [!example] Block on an incline with friction
> A block slides down a 30° incline with μ_k = 0.20 (g = 10).
>
> a = g(sin θ − μ cos θ) = 10(0.50 − 0.20 × 0.866) = **3.27 m/s²** down the slope.

## Circular motion
- Uniform circular motion: the speed is constant, but the velocity **changes direction**. Acceleration points **toward the center**: a_c = v²/r.
- **Centripetal force is not a new force.** It is the *net* inward force, supplied by tension, gravity, friction, or the normal force.
- **Vertical loop**:
  - At the top: F_N + mg = mv²/r. The minimum speed to stay on the track is √(gr).
  - At the bottom: F_N − mg = mv²/r, so the rider feels heavier.
- **Orbits**: gravity provides the centripetal force: GMm/r² = mv²/r, so v = √(GM/r). The orbital speed does not depend on the satellite's mass.

> [!example] Car on a flat curve
> A car rounds a flat curve of radius 50 m with μ_s = 0.80 (g = 10). What is the maximum speed?
>
> Friction supplies the centripetal force: μmg = mv²/r, so v = √(μgr) = √(0.8 × 10 × 50) = **20 m/s**. Mass cancels.

??? An elevator moves **down** while **slowing down**. Is the scale reading greater or less than your weight?
: Greater. Slowing a downward motion requires an **upward** acceleration, so F_N − mg = ma > 0 and F_N > mg.

??? A truck collides with a small car. Which feels the larger force?
: Neither. By Newton's third law the forces are equal in magnitude. The car has the larger *acceleration* because its mass is smaller.

??? Why do astronauts in orbit feel weightless?
: They are in continuous free fall along with their spacecraft. Gravity still acts (about 90% of its surface value), but there is no normal force pushing on them.

# Unit 3 — Work, Energy, and Power

## Work
- **W = Fd cos θ**, where θ is the angle between the force and the displacement.
- Work is positive when the force has a component along the motion, negative when it opposes the motion, and **zero when the force is perpendicular** (the normal force on a level surface; the centripetal force).
- **Work–energy theorem**: W_net = ΔK.
- On an F vs x graph, the **area** under the curve is the work done.

## Kinetic and potential energy
- K = ½mv².
- Gravitational PE near Earth: U_g = mgh, where h is measured from any reference level you choose.
- Spring PE: U_s = ½kx².
- Gravitational PE for orbits: U_g = −Gm₁m₂/r.

## Conservation of energy
**K_i + U_i + W_ext = K_f + U_f.**
- With **no external work and no friction**, mechanical energy is conserved.
- **Friction** turns mechanical energy into **internal (thermal) energy**: ΔE_th = f_k·d.
- Choose the **system** carefully:
  - If Earth is *in* the system, use U_g.
  - If Earth is outside the system, gravity does external work on it instead.

> [!example] Spring launcher
> A spring (k = 200 N/m) compressed 0.10 m launches a 0.050 kg ball straight up. How high does it rise?
>
> ½kx² = mgh, so ½(200)(0.01) = (0.050)(9.8)h. 1.0 = 0.49h, so **h ≈ 2.0 m**.

## Energy bar charts
Bar charts show K, U_g, U_s, and E_th at the initial and final moments, with any work done by external forces in between. On the exam, graders check that:
- The total is **conserved** when no external work is done.
- **Relative bar heights** match the situation (e.g., no K at the top of a toss).

## Power
- **P = W/Δt = ΔE/Δt.**
- For a constant force, **P = Fv** (instantaneous power).
- Units: watts (1 W = 1 J/s).

> [!example] Climbing stairs
> A 60 kg student climbs 5.0 m of stairs in 4.0 s. What is the average power output?
>
> P = mgh/t = (60)(9.8)(5.0)/4.0 = **735 W**.

??? A ball is dropped from height h onto a spring. At its lowest point, what form is all the energy in?
: Spring PE. The ball is momentarily at rest (K = 0). Taking the lowest point as h = 0, U_g = 0, and all the energy is ½kx².

??? Does the normal force do work on a block sliding down a frictionless ramp?
: No. The normal force is perpendicular to the displacement at every point.

# Unit 4 — Linear Momentum

## Momentum and impulse
- **p = mv**, a vector.
- **Impulse J = FΔt = Δp.** On an F vs t graph, impulse is the area under the curve.
- To reduce the force of an impact, **increase the collision time**: airbags, bent knees when landing, crumple zones. Δp is fixed, so a longer Δt means a smaller F.

> [!warn] Pitfall: bouncing versus sticking
> A ball that **bounces** off a wall has a **larger** Δp than one that sticks: from +v to −v, Δp = 2mv. Bouncing gives a larger impulse and therefore a larger force on the wall.

## Conservation of momentum
If the net **external** force on a system is zero, its total momentum is constant: **Σp_before = Σp_after**. This holds in **every** collision and explosion.
- The **velocity of the center of mass** stays constant when no external force acts.

| Collision type | Momentum | Kinetic energy |
|---|---|---|
| Elastic | Conserved | Conserved |
| Inelastic | Conserved | **Not** conserved (some becomes internal energy) |
| Perfectly inelastic (stick together) | Conserved | Maximum loss |

> [!example] Perfectly inelastic collision
> A 1,000 kg car moving at 20 m/s hits a stationary 1,500 kg car, and they stick.
>
> 1. Final speed: v = (1000 × 20)/2500 = **8.0 m/s**.
> 2. KE before: 200,000 J. KE after: ½(2500)(64) = 80,000 J.
> 3. So **120 kJ** was converted to internal energy, sound, and deformation.

> [!example] Explosion
> A 5 kg object at rest splits into a 2 kg piece moving at 6 m/s east and a 3 kg piece.
>
> Total momentum stays 0: 2(6) + 3v = 0, so **v = −4 m/s (4 m/s west)**.

## Two-dimensional collisions
Conserve momentum **separately** in x and in y.

??? Why does a gun recoil?
: Before firing, the gun–bullet system has zero momentum. The bullet gains forward momentum, so the gun gains an equal backward momentum. It recoils more slowly because its mass is much larger.

??? During a collision between two carts, is the momentum of each cart conserved?
: No. Only the **total** momentum of the system is conserved. The carts exchange momentum through equal and opposite impulses.

# Unit 5 — Torque and Rotational Dynamics

## Rotational kinematics
The rotational quantities mirror the linear ones:

| Linear | Rotational | Link |
|---|---|---|
| x (m) | θ (rad) | s = rθ |
| v (m/s) | ω (rad/s) | v = rω |
| a (m/s²) | α (rad/s²) | a_t = rα |

- The kinematic equations carry over: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αΔθ.
- On a rotating rigid object, every point has the **same ω**, but points farther from the axis move **faster** (v = rω).

## Torque
- **τ = rF sin θ** = r_⊥F: the lever arm times the force.
- Torque is greatest when the force is perpendicular to the lever arm. It is zero when the force points through the axis.
- Sign convention: counterclockwise positive, clockwise negative (or the reverse, applied consistently).

## Rotational inertia
**I = Σmr²** for point masses. It depends on the mass **and how far that mass is from the axis**.

| Object | I |
|---|---|
| Hoop or ring about its center | MR² |
| Solid disk or cylinder | ½MR² |
| Solid sphere | ⅖MR² |
| Rod about its center | (1/12)ML² |
| Rod about one end | (1/3)ML² |

**Parallel-axis theorem**: I = I_cm + Md². Inertia is always **lowest about the center of mass**.

## Newton's second law for rotation
**Στ = Iα.**

> [!example] Pulley with mass
> A rope wrapped around a solid disk pulley (M = 2 kg, R = 0.1 m) is pulled with a 4 N force. Find the angular acceleration.
>
> I = ½(2)(0.01) = 0.01 kg·m². τ = 4 × 0.1 = 0.4 N·m. α = τ/I = **40 rad/s²**.

## Equilibrium
**Static equilibrium** requires **ΣF = 0 and Στ = 0**. Choose the pivot at the location of an unknown force; that removes it from the torque equation.

> [!example] Seesaw
> A 30 kg child sits 2.0 m from the pivot. Where should a 40 kg child sit to balance?
>
> 30g(2.0) = 40g(x), so **x = 1.5 m** on the other side.

??? Why is it easier to open a door by pushing at the handle than near the hinges?
: The handle is farther from the axis, so the same force produces a larger torque (τ = rF).

??? A solid disk and a hoop of the same mass and radius receive the same torque. Which has the greater angular acceleration?
: The disk. It has the smaller rotational inertia (½MR² versus MR²), so α = τ/I is larger.

# Unit 6 — Energy and Momentum of Rotating Systems

## Rotational kinetic energy
- **K_rot = ½Iω².**
- A rolling object has both forms: K = ½mv² + ½Iω². **Rolling without slipping** requires v = ωR.
- Rotational work: W = τΔθ.

> [!example] Rolling down a ramp
> A solid sphere, a solid cylinder, and a hoop roll from rest down the same ramp. Rank them by speed at the bottom.
>
> mgh = ½mv² + ½(cMR²)(v/R)², so v = √(2gh/(1 + c)).
> - Sphere: c = ⅖, the **fastest**.
> - Cylinder: c = ½.
> - Hoop: c = 1, the slowest.
>
> Mass and radius cancel. Only the **shape** matters, because the more of the energy goes into rotation, the less goes into translation.

## Angular momentum
- **L = Iω** for a rigid body; **L = mvr⊥** for a point particle.
- **Angular impulse**: τΔt = ΔL.
- **Conservation**: if the net external torque is zero, L is constant: I₁ω₁ = I₂ω₂.

> [!example] Spinning skater
> A skater spins at 2.0 rev/s with arms out (I = 4.0 kg·m²), then pulls her arms in so I = 1.6 kg·m².
>
> ω₂ = (4.0 × 2.0)/1.6 = **5.0 rev/s**. Her rotational KE **increases**, because she does work pulling her arms in.

## Orbits
- In an orbit, gravity exerts **zero torque** about the central body, so the satellite's angular momentum is conserved. That is why it moves **faster when closer** (Kepler's second law).
- Total energy is negative for a bound orbit.
- **Escape speed**: ½mv² = GMm/r, so v = √(2GM/r).

??? A rotating stool's rider holds heavy weights out, then pulls them in. What happens to ω and to K_rot?
: ω increases, because I decreases and L is conserved. K_rot = L²/2I also increases; the energy comes from the rider's muscles doing work.

??? Why does a hollow cylinder reach the bottom of a ramp after a solid cylinder?
: More of its mass is far from the axis, so a larger share of its energy goes into rotation. Less is left for translation, so its center of mass moves more slowly.

# Unit 7 — Oscillations

## Simple harmonic motion (SHM)
SHM occurs whenever the **restoring force is proportional to displacement**: F = −kx.
- **Mass on a spring**: T = 2π√(m/k). It does **not** depend on amplitude.
- **Simple pendulum** (small angles): T = 2π√(L/g). It does **not** depend on mass or amplitude.
- Frequency f = 1/T; ω = 2πf.
- Position: x(t) = A cos(2πft).

| Position | Speed | Acceleration / force | Energy |
|---|---|---|---|
| Equilibrium (x = 0) | **Maximum** | Zero | All kinetic |
| Amplitude (x = ±A) | Zero | **Maximum** | All potential |

- Total energy E = ½kA², and it is constant. Doubling the amplitude **quadruples** the energy and doubles the maximum speed (v_max = A√(k/m)).

> [!example] Period of a mass on a spring
> A 0.50 kg mass on a spring with k = 50 N/m. Find the period, and the period if the mass is quadrupled.
>
> T = 2π√(0.5/50) = 2π(0.1) = **0.63 s**. Quadrupling the mass doubles T, to 1.26 s.

> [!warn] Pitfall: a pendulum on the Moon
> On the Moon (g ≈ 1.6 m/s²), a pendulum's period becomes **longer**. A mass on a spring keeps the **same** period, because gravity does not appear in T = 2π√(m/k).

??? How does the period of a pendulum change if you double its length?
: It increases by a factor of √2 ≈ 1.41.

??? Where is the magnitude of acceleration greatest in SHM?
: At the extremes (x = ±A), where the restoring force is greatest.

# Unit 8 — Fluids

## Density and pressure
- **ρ = m/V.** Water: 1,000 kg/m³.
- **Pressure P = F/A**, measured in pascals (1 atm = 1.01 × 10⁵ Pa).
- **Pressure at depth**: P = P₀ + ρgh. It depends only on depth, not on the shape of the container.
- **Gauge pressure** = P − P_atm = ρgh.
- **Pascal's principle**: a pressure change is transmitted throughout the fluid. In a hydraulic lift, F₁/A₁ = F₂/A₂. The force is multiplied, but the energy is not: the small piston moves farther.

## Buoyancy
**Archimedes' principle**: the buoyant force F_b = ρ_fluid·V_displaced·g, the weight of the fluid displaced.
- An object **floats** if its average density is less than the fluid's. For a floating object, F_b = mg, and the **fraction submerged = ρ_object/ρ_fluid**.
- A fully submerged object displaces its whole volume. Its apparent weight = mg − F_b.

> [!example] Fraction submerged
> Ice (ρ = 917 kg/m³) floats in seawater (ρ = 1,025 kg/m³). What fraction is submerged?
>
> 917/1025 = **89.5%**. That is the "tip of the iceberg."

## Fluid flow
- **Continuity** (incompressible fluid): A₁v₁ = A₂v₂. In a narrower pipe, the fluid moves faster. Volume flow rate Q = Av.
- **Bernoulli's equation** (conservation of energy per unit volume): P + ½ρv² + ρgh = constant along a streamline.
  - Where the fluid moves **faster** at the same height, the pressure is **lower**. This explains a shower curtain blowing inward and part of airplane lift.
- **Torricelli's theorem**: water leaving a hole a depth h below the surface of an open tank has speed v = √(2gh).

> [!example] Flow through a pipe
> Water flows at 2 m/s through a pipe of area 0.04 m², which narrows to 0.01 m² at the same height.
>
> 1. Continuity: v₂ = 2 × 4 = 8 m/s.
> 2. Bernoulli: ΔP = ½ρ(v₂² − v₁²) = ½(1000)(64 − 4) = **30,000 Pa** lower in the narrow section.

??? Does a block of steel feel a larger buoyant force at 10 m depth or at 50 m depth (incompressible water)?
: The same. The buoyant force depends on the volume displaced and the fluid density, not on depth. Pressure grows with depth, but the *difference* between the bottom and top faces stays the same.

??? Why do your ears hurt at the bottom of a pool?
: Pressure increases with depth (P = P₀ + ρgh). The outside pressure on the eardrum exceeds the pressure inside the ear.

# Free-response and lab strategy

## Linearizing data (Experimental Design FRQ)
To find a constant from a slope, rearrange the equation into the form **y = (slope)x**:
- Pendulum: T² = (4π²/g)L. Plot T² against L; the slope is 4π²/g, so g = 4π²/slope.
- Spring: T² = (4π²/k)m. Plot T² against m; k = 4π²/slope.
- Projectile from height h: x = v√(2h/g). Plot x against √h.
- Draw a **best-fit line**, not a point-to-point connection. Use points *on the line* to calculate the slope.

## The paragraph-length argument (QQT)
1. State the claim.
2. Cite the **principle or law** (e.g., conservation of energy).
3. Connect it **step by step** to the variables in the problem.
4. Conclude by restating the answer.

Keep the reasoning consistent with your derived equation; graders check that the two agree.

## Common lab procedure points
- Measure with appropriate tools: a meterstick, a stopwatch (time **10 oscillations** and divide by 10, to cut reaction-time error), photogates, motion sensors, force probes.
- Repeat trials and average them.
- Change one variable at a time.
- When asked about error, name a **specific** source and the direction it pushes the result.

> [!tip] Answer "how would the answer change?" questions with ratios
> For "if the mass doubles, how does the period change?", write the equation as a ratio: T₂/T₁ = √(m₂/m₁) = √2.

# Common pitfalls across the course
- Including "centripetal force" or "ma" in a free-body diagram.
- Assuming F_N = mg in every situation (inclines, elevators, loops).
- Thinking a moving object needs a net force to keep moving.
- Forgetting that momentum is a **vector**, so directions and signs matter.
- Treating KE as conserved in an inelastic collision.
- Using v = ωR for an object that slips.
- Treating the third-law pair as acting on the same object.
- Including the object's own mass in the "fraction submerged" calculation incorrectly; use the density ratio.

# Condensed facts
- Kinematics (constant a): v = v₀ + at; Δx = v₀t + ½at²; v² = v₀² + 2aΔx.
- Projectiles: v_x is constant; the vertical motion sets the time.
- ΣF = ma; f_k = μ_kN; F_s = −kx; F_g = Gm₁m₂/r²; a_c = v²/r.
- W = Fd cos θ = ΔK (net); K = ½mv²; U_g = mgh; U_s = ½kx²; P = W/t = Fv.
- p = mv; J = FΔt = Δp; momentum is conserved in every collision when no external force acts.
- τ = rF sin θ; Στ = Iα; L = Iω; K_rot = ½Iω²; rolling: v = ωR.
- T_spring = 2π√(m/k); T_pendulum = 2π√(L/g).
- P = P₀ + ρgh; F_b = ρVg; A₁v₁ = A₂v₂; P + ½ρv² + ρgh = constant.

# Test yourself: mixed review

??? A ball is thrown horizontally at 15 m/s from a 45 m cliff (g = 10). How long until it lands, and how far out?
: 45 = ½(10)t², so t = 3.0 s. Horizontal distance: 15 × 3.0 = **45 m**.

??? A 2 kg box is pulled across a floor by a 20 N force at 37° above horizontal (cos 37° = 0.8, sin 37° = 0.6), with μ_k = 0.5 and g = 10. Find the acceleration.
: N = mg − F sin θ = 20 − 12 = 8 N, so f = 4 N. F_x = 16 N. a = (16 − 4)/2 = **6 m/s²**.

??? Why can a satellite in a circular orbit move at constant speed without any engine?
: Gravity is always perpendicular to its velocity, so gravity does no work. It changes only the direction of motion.

??? A rod pivoted at one end is released from horizontal. Is its angular acceleration constant as it swings down?
: No. The torque from gravity, τ = mg(L/2) cos θ, decreases as the rod swings toward vertical, so α decreases.

??? A wooden block floats with 60% of its volume submerged in water. What is its density?
: 0.60 × 1,000 = **600 kg/m³**.
`;
