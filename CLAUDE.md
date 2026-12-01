# Project Context — My Sidekick

## Concept
Redesign the familiar ChatGPT conversation experience by adding a **personal, customizable avatar** that lives near the prompt composer and joins the user's work. Keep the existing chat mental model; make it more playful through the avatar's presence, movement and small task-related actions—not through a wholesale interface redesign.

The avatar represents the **user's digital self**, not the AI. It should feel like a little companion the user has created and recognises across conversations.

## Core Experience
- Users can personalise a character with a small set of choices: character/base type, colour, face or expression, and optional accessories.
- The avatar has a calm idle state near the composer. It reacts to typing, submission, completion and interruption.
- When a task begins, it can travel to the relevant part of the interface and perform a contextual action:
  - **Writing:** moves alongside the response as text appears; may point to or tap the finished text.
  - **Research:** visits source/result cards and helps arrange or highlight them.
  - **Image creation:** moves to the canvas and performs a drawing/painting gesture while the image is generated.
  - **Coding:** visits the code area and reacts as code is produced or tested.
  - **Data analysis:** points to charts, highlights values or moves between findings.
- When the task ends, it returns to its home position. Users can interrupt or stop its movement at any time.
- Actions must follow real application events and task states. Never fake searching, reading, writing, generating or other work that has not happened.

## Product Principles
1. **Preserve familiarity:** retain a recognisable chat layout, conversation history and prompt composer. The avatar is an enhancement, not a replacement for chat.
2. **Playful, not distracting:** use short, purposeful actions. Never block text, controls or reading.
3. **Personal continuity:** save the user's avatar configuration and reuse it across conversations.
4. **Useful across tasks:** support quick questions as well as writing, research, coding, image creation and data analysis. Do not make every request trigger an elaborate animation.
5. **Accessible and responsive:** respect reduced-motion preferences, support keyboard/touch interaction and provide a static or simplified fallback on constrained devices.

## Technical Direction
Do not commit to a character library or renderer upfront. Compare options with a small proof of concept, then choose the simplest approach that achieves the required expressiveness and performance.

Potential approaches (not requirements):
- Libraries.dev Bot Avatars for a lightweight customizable character.
- Rive for rigged characters, state machines and authored transitions.
- SVG/Canvas with GSAP for a lightweight custom character and controlled movement.
- Three.js / React Three Fiber for a fully 3D character if the experience genuinely benefits from it.
- Lottie for selected pre-authored actions, not unrestricted navigation.

Keep avatar appearance, behaviour/state, and interface choreography separate so the renderer can be replaced without rebuilding the product logic. Reuse animation primitives (idle, notice, move, point, tap, carry, celebrate, return) and compose them into task-specific sequences.

## Build Scope
Create a polished, working prototype with:
- Familiar chat layout and composer.
- Avatar creation/customisation and saved configuration.
- Clear avatar states: idle, noticed, moving, working, complete and interrupted.
- At least four demonstrated task flows: writing, research, image creation and coding (data analysis may be added if scope allows).
- Mock conversation/task data is acceptable, but make simulated behaviour clear and keep state transitions functional.

Before implementation, inspect the existing project and available dependencies. Reuse what is useful; avoid unnecessary packages, complex infrastructure and overengineering. Prioritise a convincing end-to-end interaction over a large number of incomplete animations.

## Acceptance Checks
- The avatar can be customised and the choices persist after refresh.
- The avatar reacts to real UI events and visits the correct content area for each demonstrated task.
- It returns home after completion and stops immediately when interrupted.
- It never obscures essential content or prevents normal chat use.
- The interface remains usable without animation and on smaller screens.
- The implementation is performant, maintainable and easy to extend with new avatar actions.
