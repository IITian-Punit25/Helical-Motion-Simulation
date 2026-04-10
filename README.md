<div align="center">

# Helical Motion Simulation

### 3D interactive simulation of charged particles in uniform magnetic fields.

<br>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)

<br>

A web-based physics visualization tool utilizing JavaScript and Three.js to generate real-time numerical trajectories mapped from fundamental Lorentz force formulations. 

<br>

---

</div>

<br>

## Overview

This project provides an interactive 3D simulation calculating the continuous progression of a charged particle moving efficiently across a uniform magnetic field mapping. The particle trajectory is generated interactively by numerically integrating defining Lorentz force equations. Analytical helical algorithms are not explicitly hard-coded; rather, the dynamic helical motion naturally resolves from fundamental mechanics.

Designed as an educational physics visualization hub and an applied methodology project bridging classical electromagnetism and computational calculation variables.

<br>

## Physical Model

The active particle state resolves dynamically via standard Lorentz force architecture:

$$ \vec{F} = q (\vec{v} \times \vec{B}) $$

Variables defined:
- $q$: Particle charge mapping
- $\vec{v}$: Particle operative velocity
- $\vec{B}$: Magnetic field parameter

### Boundary Assumptions
- Uniform magnetic field vector mapped longitudinally along the x-axis.
- Absence of interconnected electric field variables.
- Strictly non-relativistic progression operations.
- Isolated single-particle evaluation constraints.

### Analytical Behavior
- Applied magnetic forces maintain continuous perpendicular orientation to operative velocity.
- Target speed and kinematic properties remain functionally constant given exact evaluations.
- Cross-sectional motion arrays evaluate as discrete circular pathways on the dimensional plane opposite magnetic alignment.
- Combined lateral and rotational progression matrices manifest physical helical mapping pathways.

<br>

## Numerical Method

The simulation sequences utilize discrete integrations configured via forward Euler processing architecture.

**Velocity update:**
$$ \vec{v}_{new} = \vec{v}_{old} + \vec{a} \cdot dt $$

**Position update:**
$$ \vec{r}_{new} = \vec{r}_{old} + \vec{v}_{new} \cdot dt $$

**Calculated Acceleration:**
$$ \vec{a} = \frac{q}{m} (\vec{v} \times \vec{B}) $$

### Accuracy Iterations
Numerical processing variables utilizing standard forward Euler routines do not execute under intrinsic total energy conservation constraints:
- Moderated process $dt$ variables invoke slight mechanical energy deviations continuously.
- Shrinking integrated processing loops exponentially reduces calculation drift characteristics.
- Utilizing extreme $dt$ configurations confirms mechanical variables hold essentially uniform properties, successfully demonstrating analytical limits modeling true physiological states.

<br>

## Features

- **Live 3D Visualization**: Generates dimensional spatial renderings targeting immediate kinetic pathways.
- **Parametric Inputs**: Real-time adjustable parameters dictating Charge ($q$), Mass ($m$), Magnetic array magnitude ($B$), initialization velocity limits ($v_0$), vector pitch trajectories, and mechanical loop durations ($dt$).
- **Integrated Diagnostics**: Running telemetry arrays rendering structural Time, Vector components, Position, and discrete Kinetic tracking.
- **Trajectory Maps**: Spatial path mapping maintaining absolute continuous trail representation.

<br>

## Quick Start

```bash
# Clone the repository framework
git clone https://github.com/punitxdev/Helical-Motion-Simulation.git
cd Helical-Motion-Simulation

# Application deployment target
open index.html                    # macOS
xdg-open index.html                # Linux
python3 -m http.server 8080        # Universal environment deployment
```

<br>

## Limitations & Architecture Revisions

- Leverages fundamental Euler mapping resulting in eventual numerical deviance during indefinite cyclic integrations.
- Excludes relativistic bounds modeling and secondary electric array interactions.

### Future Improvements
- Operational substitution parameters integrating strictly conservative Boris methodologies.
- Comparative evaluation logic mapping structural error patterns.
- Expanded field calculations modeling deterministic ExB drift pathways.

<br>
