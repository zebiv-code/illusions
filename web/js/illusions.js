// Illusion data catalog
// Categories: Geometric, Motion, Color & Brightness, Ambiguous, Impossible, Size & Scale, Afterimage, Peripheral

export const CATEGORIES = [
    { id: 'geometric', name: 'Geometric', color: '#e74c3c' },
    { id: 'motion', name: 'Motion', color: '#3498db' },
    { id: 'color', name: 'Color & Brightness', color: '#f39c12' },
    { id: 'ambiguous', name: 'Ambiguous', color: '#2ecc71' },
    { id: 'impossible', name: 'Impossible', color: '#9b59b6' },
    { id: 'size', name: 'Size & Scale', color: '#1abc9c' },
    { id: 'afterimage', name: 'Afterimage', color: '#e67e22' },
    { id: 'peripheral', name: 'Peripheral', color: '#fd79a8' },
];

export const ILLUSIONS = [
    {
        id: 'muller-lyer',
        name: 'Müller-Lyer Illusion',
        category: 'geometric',
        renderer: 'mullerLyer',
        description: 'Two lines of equal length appear different because of the direction of arrowheads at their ends.',
        explanation: 'The brain uses the angle of the arrowheads as a depth cue. Outward-pointing fins suggest an inside corner (farther away), making the line seem longer. Inward-pointing fins suggest an outside corner (closer), making it seem shorter. This is thought to be learned from experience with architectural corners in carpentered environments.',
        controls: [
            { type: 'range', id: 'finAngle', label: 'Fin Angle', min: 15, max: 75, value: 35 },
            { type: 'checkbox', id: 'showGuides', label: 'Show equal lengths' }
        ]
    },
    {
        id: 'cafe-wall',
        name: 'Café Wall Illusion',
        category: 'geometric',
        renderer: 'cafeWall',
        description: 'Parallel horizontal lines appear to slope and converge, created by offset rows of alternating dark and light tiles.',
        explanation: 'The mortar lines between rows are actually perfectly parallel. The alternating offset of dark and light tiles, combined with the gray mortar, creates irradiation effects at the tile boundaries. The visual system interprets these local contrast differences as wedge-shaped distortions, making straight lines appear tilted. First observed on the tiles of a café in Bristol, England.',
        controls: [
            { type: 'range', id: 'offset', label: 'Tile Offset', min: 0, max: 50, value: 25 },
            { type: 'checkbox', id: 'showLines', label: 'Highlight mortar lines' }
        ]
    },
    {
        id: 'hermann-grid',
        name: 'Hermann Grid',
        category: 'peripheral',
        renderer: 'hermannGrid',
        description: 'Gray dots appear at the intersections of white lines between black squares — but only in your peripheral vision.',
        explanation: 'This is caused by lateral inhibition in the retina. At intersections, the white corridors extend in four directions, providing more total light stimulation. Surrounding ganglion cells inhibit the central response more strongly at intersections than along corridors, producing the perception of darker spots. The effect disappears when you look directly at an intersection because foveal vision has much higher resolution.',
        controls: [
            { type: 'range', id: 'gridSize', label: 'Grid Size', min: 3, max: 10, value: 6 },
            { type: 'range', id: 'gap', label: 'Line Width', min: 4, max: 16, value: 8 }
        ]
    },
    {
        id: 'rotating-snakes',
        name: 'Rotating Snakes',
        category: 'motion',
        renderer: 'rotatingSnakes',
        description: 'Static concentric rings of colored segments appear to rotate slowly, especially in peripheral vision.',
        explanation: 'Created by Akiyoshi Kitaoka, this exploits differences in neural processing speed for different luminance levels. The specific sequence of black → dark color → white → light color creates asymmetric temporal responses in motion-detecting neurons. The brain interprets these timing differences as actual movement. The effect is strongest in peripheral vision where motion sensitivity is higher.',
        controls: [
            { type: 'range', id: 'rings', label: 'Rings', min: 2, max: 6, value: 4 },
        ]
    },
    {
        id: 'checker-shadow',
        name: 'Checker Shadow',
        category: 'color',
        renderer: 'checkerShadow',
        description: 'Two squares on a checkerboard appear very different in shade, but are actually the exact same color.',
        explanation: 'Discovered by Edward Adelson at MIT. The visual system doesn\'t simply measure luminance — it tries to determine the actual surface color by accounting for shadows, lighting, and context. Square A (in light) is interpreted as a dark square, while Square B (in shadow) is interpreted as a light square in shadow. The brain "discounts" the shadow, making B appear lighter than it physically is. Both squares are identical RGB values.',
        controls: [
            { type: 'checkbox', id: 'showProof', label: 'Show connecting strip' }
        ]
    },
    {
        id: 'necker-cube',
        name: 'Necker Cube',
        category: 'ambiguous',
        renderer: 'neckerCube',
        description: 'A wireframe cube that spontaneously flips between two different 3D orientations as you watch it.',
        explanation: 'Because the wireframe provides no occlusion cues (no hidden lines), the 2D image is consistent with two different 3D interpretations. The brain alternates between these two valid interpretations because neither receives stronger evidence. This bistable perception reveals that vision is an active process of interpretation, not passive recording. The switching rate increases with attention and cognitive load.',
        controls: [
            { type: 'range', id: 'size', label: 'Cube Size', min: 40, max: 120, value: 80 },
            { type: 'checkbox', id: 'colorFaces', label: 'Color hint (removes ambiguity)' }
        ]
    },
    {
        id: 'penrose-triangle',
        name: 'Penrose Triangle',
        category: 'impossible',
        renderer: 'penroseTriangle',
        description: 'Drag the slider to rotate — at the magic angle it looks like an impossible solid triangle. Rotate to reveal the trick.',
        explanation: 'Also called the tribar, it was first created by Oscar Reutersvärd in 1934 and independently by Roger Penrose in 1958. Each corner appears to be a valid right-angle joint connecting three beams. Locally, every part makes sense in 3D. But globally, the object is impossible — following any beam around the triangle returns you to your starting point after three 90° turns in the same plane, which is geometrically impossible. The "magic angle" is the isometric (1,1,1) viewpoint where three orthogonal beams project into a seamless triangle. Rotate away to see that the beams don\'t actually connect.',
        controls: [
            { type: 'range', id: 'rotateY', label: 'Rotate', min: -180, max: 180, value: 0 },
            { type: 'button', id: 'resetAngle', label: 'Reset to magic angle' },
        ]
    },
    {
        id: 'ebbinghaus',
        name: 'Ebbinghaus Illusion',
        category: 'size',
        renderer: 'ebbinghaus',
        description: 'Two identical circles appear different in size depending on the size of surrounding circles.',
        explanation: 'Also called the Titchener illusion. The central circle surrounded by large circles appears smaller, while the one surrounded by small circles appears larger. This demonstrates that our perception of size is relative, not absolute — the brain judges size by comparison with nearby objects. This may be an evolved adaptation for judging the significance of objects relative to their surroundings.',
        controls: [
            { type: 'range', id: 'surroundSize', label: 'Surround Size Ratio', min: 30, max: 80, value: 50 },
            { type: 'checkbox', id: 'showEqual', label: 'Show equal size guides' }
        ]
    },
    {
        id: 'ponzo',
        name: 'Ponzo Illusion',
        category: 'size',
        renderer: 'ponzo',
        description: 'Two identical horizontal lines between converging lines appear different in length — the upper one looks longer.',
        explanation: 'The converging lines create a perspective cue that mimics railroad tracks or a road receding into the distance. The brain interprets the upper line as being farther away. Since both lines cast the same retinal image size, the "farther" line must be larger in reality — so the brain scales it up. This demonstrates size constancy: the brain\'s automatic compensation for distance when judging size.',
        controls: [
            { type: 'range', id: 'convergence', label: 'Convergence', min: 10, max: 40, value: 25 },
            { type: 'checkbox', id: 'showGuides', label: 'Show equal lengths' }
        ]
    },
    {
        id: 'zollner',
        name: 'Zöllner Illusion',
        category: 'geometric',
        renderer: 'zollner',
        description: 'Parallel lines appear to converge and diverge when crossed by short diagonal lines.',
        explanation: 'The short diagonal lines create local orientation contrasts that bias the perceived angle of the main lines. Each diagonal activates orientation-selective neurons that interact with those processing the main lines, shifting their perceived tilt. The alternating direction of the diagonals makes adjacent parallel lines appear to tilt in opposite directions, creating the illusion they\'re converging and diverging.',
        controls: [
            { type: 'range', id: 'hashAngle', label: 'Hash Angle', min: 15, max: 60, value: 40 },
            { type: 'checkbox', id: 'hideHashes', label: 'Hide diagonal lines' }
        ]
    },
    {
        id: 'kanizsa-triangle',
        name: 'Kanizsa Triangle',
        category: 'geometric',
        renderer: 'kanizsaTriangle',
        description: 'A bright white triangle appears to float above the image, even though no triangle is actually drawn.',
        explanation: 'The brain constructs illusory contours to create the simplest, most likely interpretation of the visual scene. The pac-man shapes and line gaps are interpreted as being caused by an occluding white triangle rather than being independent, arbitrary shapes. This demonstrates the Gestalt principle of closure and shows that the visual system actively constructs objects, filling in information that isn\'t physically present.',
        controls: [
            { type: 'range', id: 'pacSize', label: 'Inducer Size', min: 20, max: 60, value: 40 },
            { type: 'checkbox', id: 'showFull', label: 'Complete the circles' }
        ]
    },
    {
        id: 'simultaneous-contrast',
        name: 'Simultaneous Contrast',
        category: 'color',
        renderer: 'simultaneousContrast',
        description: 'Identical gray squares appear lighter or darker depending on whether they sit on a dark or light background.',
        explanation: 'The visual system enhances differences at boundaries through lateral inhibition — neurons processing the gray square on a dark background receive less inhibition from their dark surroundings, making the square appear lighter. On the light background, surrounding neurons are more active and inhibit the response to the gray, making it appear darker. This is the foundation of many color and brightness illusions.',
        controls: []
    },
    {
        id: 'motion-aftereffect',
        name: 'Motion Aftereffect',
        category: 'afterimage',
        renderer: 'motionAftereffect',
        description: 'Stare at the spinning spiral for 20 seconds, then look away — stationary objects appear to move.',
        explanation: 'Also called the waterfall illusion. Prolonged viewing of motion in one direction fatigues the direction-selective neurons responding to that motion. When you look at a stationary scene, the un-adapted neurons responding to the opposite direction dominate, creating the perception of motion in the reverse direction. This reveals that our perception of stillness is actually a balance between opposing motion signals.',
        controls: [
            { type: 'range', id: 'speed', label: 'Speed', min: 1, max: 5, value: 2 },
        ]
    },
    {
        id: 'lilac-chaser',
        name: 'Lilac Chaser',
        category: 'peripheral',
        renderer: 'lilacChaser',
        description: 'Stare at the center cross. A green dot appears to chase the gap, and the lilac dots fade away entirely.',
        explanation: 'Three separate phenomena combine: (1) The green dot is a negative afterimage — fatigued magenta-sensing cells produce a green response when the stimulus disappears. (2) The apparent motion of the green dot is phi motion — the brain connects sequential position changes into smooth movement. (3) The fading of the lilac dots is Troxler\'s fading — unchanging peripheral stimuli are gradually suppressed by neural adaptation, especially when fixating on a central point.',
        controls: [
            { type: 'range', id: 'speed', label: 'Speed', min: 50, max: 200, value: 100 },
        ]
    },
    {
        id: 'moire-pattern',
        name: 'Moiré Patterns',
        category: 'motion',
        renderer: 'moirePattern',
        description: 'Two overlapping grids of lines create shimmering, flowing interference patterns as one rotates.',
        explanation: 'Moiré patterns emerge from the mathematical interference between two regular patterns. Where lines nearly align, they create bright zones; where they\'re out of phase, they create dark zones. Even tiny rotations produce large-scale flowing patterns because small angular differences accumulate over distance. These patterns aren\'t truly illusory — they\'re real luminance variations — but the brain perceives them as motion and depth that isn\'t physically there.',
        controls: [
            { type: 'range', id: 'speed', label: 'Rotation Speed', min: 1, max: 10, value: 3 },
            { type: 'range', id: 'density', label: 'Line Density', min: 4, max: 12, value: 7 },
        ]
    },
    {
        id: 'hering',
        name: 'Hering Illusion',
        category: 'geometric',
        renderer: 'hering',
        description: 'Two straight parallel lines appear to bow outward when drawn over a starburst of radiating lines.',
        explanation: 'The radiating lines create a perspective context that mimics a vanishing point. The visual system interprets this as depth, and the parallel lines appear to curve away from the "vanishing point." Each small segment of the parallel line is locally displaced by the angle of the nearest radiating line, creating an overall impression of curvature. This is essentially the Zöllner illusion applied radially.',
        controls: [
            { type: 'range', id: 'numRays', label: 'Number of Rays', min: 8, max: 30, value: 18 },
            { type: 'checkbox', id: 'hideRays', label: 'Hide radiating lines' }
        ]
    },
    {
        id: 'spinning-dancer',
        name: 'Spinning Dancer',
        category: 'ambiguous',
        renderer: 'spinningDancer',
        description: 'A silhouette figure can be seen spinning either clockwise or counterclockwise — and can switch spontaneously.',
        explanation: 'The silhouette removes all depth cues (shading, perspective, occlusion), making the rotation direction ambiguous. The brain must "choose" a 3D interpretation of the 2D projection. Most people initially see clockwise rotation. The switch happens when the brain\'s interpretation flips — similar to the Necker cube. This is NOT a test of "left brain vs right brain" (that\'s a myth), but rather a demonstration of bistable perception.',
        controls: [
            { type: 'range', id: 'speed', label: 'Speed', min: 1, max: 5, value: 2 },
        ]
    },
    {
        id: 'scintillating-grid',
        name: 'Scintillating Grid',
        category: 'peripheral',
        renderer: 'scintillatingGrid',
        description: 'White dots at intersections appear to flash black as you move your eyes across the grid.',
        explanation: 'An enhanced version of the Hermann Grid. The white dots at intersections appear to scintillate (flash dark) because of the same lateral inhibition mechanism, but the added dots create a stronger effect. As your eyes saccade across the image, the transient neural responses at newly fixated intersections briefly produce the dark dot percept before higher-resolution foveal processing corrects it. The dot you\'re directly looking at always appears white.',
        controls: [
            { type: 'range', id: 'gridSize', label: 'Grid Size', min: 3, max: 8, value: 5 },
        ]
    },
    {
        id: 'fraser-spiral',
        name: 'Fraser Spiral',
        category: 'geometric',
        renderer: 'fraserSpiral',
        description: 'What appears to be a spiral is actually a series of concentric circles — trace one with your finger to verify.',
        explanation: 'The twisted cord elements that make up each circle create local tilt signals. Because adjacent circles have their twists aligned, the brain links segments across circles, perceiving a continuous spiral rather than separate rings. This is an example of how local orientation information can override global shape perception — the brain connects nearby tilted elements into what seems like the most coherent global pattern.',
        controls: [
            { type: 'range', id: 'rings', label: 'Number of Rings', min: 3, max: 8, value: 5 },
        ]
    },
    {
        id: 'white-illusion',
        name: "White's Illusion",
        category: 'color',
        renderer: 'whiteIllusion',
        description: 'Gray patches on black and white stripes appear different shades, despite being identical — contradicting simple contrast.',
        explanation: 'Unlike simultaneous contrast (where surround darkness makes things appear lighter), here the gray on black stripes looks DARKER and the gray on white stripes looks LIGHTER. This contradicts lateral inhibition explanations. Instead, the brain assigns each gray patch to the stripe it appears to belong to, then adjusts its perceived brightness based on that group membership. This suggests higher-level perceptual organization, not just low-level retinal processing.',
        controls: []
    },
    {
        id: 'schroder-stairs',
        name: 'Schröder Stairs',
        category: 'ambiguous',
        renderer: 'schroderStairs',
        description: 'Stare at the stairs and they seem to switch direction every 10–15 seconds — even though the image never changes.',
        explanation: 'Like the Necker Cube, this is a bistable figure. The staircase can be perceived as ascending from left to right (viewed from above) or descending from left to right (viewed from below). The brain alternates between these two equally valid 3D interpretations because the 2D drawing is consistent with both. First described by Heinrich Schröder in 1858.',
        controls: [
            { type: 'range', id: 'steps', label: 'Steps', min: 3, max: 8, value: 6 },
        ]
    },
    {
        id: 'curvature-blindness',
        name: 'Curvature Blindness',
        category: 'motion',
        renderer: 'curvatureBlindness',
        description: 'Focus on the cross — the red dots appear to follow wavy paths, even though they move in perfectly straight lines.',
        explanation: 'Discovered by Kohske Takahashi in 2017. When the dots move against a background of wavy lines, the brain\'s motion processing is influenced by the surrounding contours. In peripheral vision, the wavy context biases the perceived trajectory. When you look directly at a dot, it clearly moves straight — but in the periphery, the surrounding wave pattern captures the perceived motion path.',
        controls: [
            { type: 'range', id: 'speed', label: 'Speed', min: 1, max: 5, value: 2 },
        ]
    },
    {
        id: 'color-assimilation-rings',
        name: 'Color Assimilation Rings',
        category: 'color',
        renderer: 'colorAssimilationRings',
        description: 'Concentric rings of scattered red and blue dots create shimmering interference patterns that appear to rotate and pulse.',
        explanation: 'This combines several phenomena: color assimilation (where surrounding colors bleed into nearby regions), temporal aliasing from the dense dot patterns, and peripheral motion sensitivity. The random dot texture prevents the visual system from locking onto stable features, so the boundary between red and blue regions appears to shift and flow. The effect is enhanced in peripheral vision.',
        controls: [
            { type: 'range', id: 'speed', label: 'Rotation Speed', min: 1, max: 5, value: 1 },
        ]
    },
    {
        id: 'straight-line-circle',
        name: 'Straight Lines, Circular Path',
        category: 'motion',
        renderer: 'straightLineCircle',
        description: 'Balls appear to orbit in a perfect circle, but each one is actually moving in a straight line back and forth.',
        explanation: 'Each ball oscillates along a straight line (a diameter of the circle), but the balls are evenly phase-shifted so that at any moment they lie on a circle. This is a physical demonstration that circular motion can be decomposed into two perpendicular linear oscillations (sine and cosine). Your brain groups the balls into a single rotating object rather than seeing independent linear motions — a powerful Gestalt grouping effect.',
        controls: [
            { type: 'range', id: 'numBalls', label: 'Number of Balls', min: 4, max: 16, value: 8 },
            { type: 'range', id: 'speed', label: 'Speed', min: 1, max: 5, value: 2 },
            { type: 'checkbox', id: 'showLines', label: 'Show straight-line paths' }
        ]
    },
    {
        id: 'extinction-illusion',
        name: 'Extinction Illusion',
        category: 'peripheral',
        renderer: 'extinctionIllusion',
        description: 'There are 12 black dots at intersections, but your brain cannot see them all at once — most vanish in peripheral vision.',
        explanation: 'Also called Ninio\'s Extinction Illusion. The complex grid pattern overwhelms peripheral vision\'s limited resolution. The intersections where dots are placed look identical to empty intersections in the periphery, so the visual system "fills in" the expected pattern (no dot) rather than detecting the actual dot. You can only confirm a dot exists by looking directly at it, at which point others disappear. This dramatically demonstrates the limits of peripheral visual awareness.',
        controls: []
    },
    {
        id: 'kitaoka-globe',
        name: 'Kitaoka Moving Globe',
        category: 'motion',
        renderer: 'kitaokaGlobe',
        description: 'A static checkerboard sphere appears to drift and wobble against a similar background — nothing is actually moving.',
        explanation: 'Created by Akiyoshi Kitaoka, the master of motion illusions. The effect relies on asymmetric luminance steps around each tile: the specific arrangement of light-dark-medium boundaries creates signals that motion-detecting neurons interpret as slow drift. The spherical distortion of the checkerboard inside the globe creates a different phase relationship than the flat background, so the two regions appear to move relative to each other.',
        controls: [
            { type: 'range', id: 'tileSize', label: 'Tile Size', min: 8, max: 24, value: 14 },
        ]
    },
    {
        id: 'rubins-vase',
        name: "Rubin's Vase",
        category: 'ambiguous',
        renderer: 'rubinsVase',
        description: 'You see either a white vase or two dark faces in profile — but never both at the same time.',
        explanation: 'Created by Danish psychologist Edgar Rubin around 1915. This is the classic demonstration of figure-ground ambiguity. The visual system must decide which region is the "figure" (object) and which is the "ground" (background). Both interpretations are equally valid, so the brain alternates. Whichever region is seen as figure appears to have a defined shape and sit in front, while the ground appears shapeless and extends behind.',
        controls: []
    },
    {
        id: 'poggendorff',
        name: 'Poggendorff Illusion',
        category: 'geometric',
        renderer: 'poggendorff',
        description: 'A diagonal line passing behind a rectangle appears misaligned — the two visible segments don\'t seem to connect.',
        explanation: 'First described by Johann Poggendorff in 1860. When a straight line is interrupted by an occluding rectangle, the brain misjudges where the line should emerge on the other side. The acute angles between the diagonal and the vertical edges of the rectangle are perceptually expanded, causing the continuation to appear displaced. The effect is strongest for lines near 45° and disappears for horizontal or vertical lines.',
        controls: [
            { type: 'range', id: 'angle', label: 'Line Angle', min: 20, max: 70, value: 45 },
            { type: 'range', id: 'width', label: 'Bar Width', min: 30, max: 80, value: 50 },
            { type: 'checkbox', id: 'showTrue', label: 'Show true alignment' }
        ]
    },
    {
        id: 'jastrow',
        name: 'Jastrow Illusion',
        category: 'size',
        renderer: 'jastrow',
        description: 'Two identical curved shapes — the lower one always appears larger than the upper one.',
        explanation: 'Described by psychologist Joseph Jastrow in 1889. The short edge of the upper shape is adjacent to the long edge of the lower shape. The brain compares these nearby edges directly, making the lower shape appear larger by contrast. This relative size comparison overrides the absolute size information. The effect persists even when you know the shapes are identical — you can\'t unsee it.',
        controls: [
            { type: 'range', id: 'curvature', label: 'Curvature', min: 20, max: 60, value: 40 },
            { type: 'checkbox', id: 'showEqual', label: 'Overlay to show equal size' }
        ]
    },
    {
        id: 'delboeuf',
        name: 'Delboeuf Illusion',
        category: 'size',
        renderer: 'delboeuf',
        description: 'Two identical circles appear different sizes depending on the surrounding ring — like food portions on different sized plates.',
        explanation: 'Named after Belgian psychologist Joseph Delboeuf (1865). A circle surrounded by a slightly larger ring appears bigger than the same circle surrounded by a much larger ring. The brain judges size relative to the surrounding context. This is why restaurants use large plates to make portions look smaller, and why the same pizza looks bigger on a small cutting board. Related to the Ebbinghaus illusion but using continuous rings.',
        controls: [
            { type: 'range', id: 'ringRatio', label: 'Ring Size Ratio', min: 20, max: 80, value: 50 },
        ]
    },
    {
        id: 'cornsweet',
        name: 'Cornsweet Illusion',
        category: 'color',
        renderer: 'cornsweet',
        description: 'Two halves appear to be different shades of gray, but they are actually identical — only the edge between them differs.',
        explanation: 'Also called the Craik–Cornsweet–O\'Brien illusion. A luminance gradient at the boundary (dark-to-light on one side, light-to-dark on the other) tricks the visual system into "filling in" different brightness levels across each entire half. The brain uses edge information to infer surface properties, assuming that if one side of a boundary is darker at the edge, the entire surface must be darker. This is how the brain efficiently processes large uniform surfaces — by relying on edge detection.',
        controls: [
            { type: 'range', id: 'edgeWidth', label: 'Edge Width', min: 5, max: 40, value: 15 },
            { type: 'checkbox', id: 'hideEdge', label: 'Remove edge (reveals truth)' }
        ]
    },
    {
        id: 'shepard-tables',
        name: 'Shepard Tables',
        category: 'size',
        renderer: 'shepardTables',
        description: 'Two parallelogram tabletops appear to have completely different proportions — one long and thin, one short and wide — but they are identical.',
        explanation: 'Created by Roger Shepard. The brain interprets the 2D parallelograms as 3D tabletops seen in perspective. The "long thin" table is interpreted as receding into the distance, so the brain enlarges its perceived length. The "short wide" table is interpreted as extending sideways, so its width is perceived as greater. Size constancy scaling — the same mechanism as the Ponzo illusion — automatically compensates for the implied depth, distorting our perception of the 2D shapes.',
        controls: [
            { type: 'checkbox', id: 'showOverlay', label: 'Overlay to show identical shapes' }
        ]
    },
    {
        id: 'penrose-stairs',
        name: 'Penrose Stairs',
        category: 'impossible',
        renderer: 'penroseStairs',
        description: 'A staircase that appears to ascend (or descend) endlessly in a loop — each step goes up, yet you return to where you started.',
        explanation: 'Created by Lionel and Roger Penrose in 1959, later made famous by M.C. Escher in "Ascending and Descending." Like the Penrose triangle, each local section appears valid in 3D — stairs going up with proper perspective. But globally, four flights of stairs make four 90° turns while continuously ascending, which is geometrically impossible. The illusion works because the brain processes local depth cues independently without checking global consistency.',
        controls: [
            { type: 'range', id: 'size', label: 'Size', min: 40, max: 100, value: 70 },
        ]
    },
    {
        id: 'troxler-fading',
        name: "Troxler's Fading",
        category: 'afterimage',
        renderer: 'troxlerFading',
        description: 'Stare at the center dot without moving your eyes — the colored ring gradually fades and disappears into the background.',
        explanation: 'Discovered by Ignaz Paul Vital Troxler in 1804. When you fixate steadily, neurons responding to unchanging peripheral stimuli gradually adapt and stop firing. Normally, tiny involuntary eye movements (microsaccades) constantly refresh the retinal image, preventing fading. But low-contrast, blurry stimuli in the periphery are especially susceptible because microsaccades don\'t generate enough change to re-excite the adapted neurons. The brain fills the faded region with the surrounding color.',
        controls: []
    },
    {
        id: 'wundt',
        name: 'Wundt Illusion',
        category: 'geometric',
        renderer: 'wundt',
        description: 'Two straight parallel lines appear to bow inward when drawn over converging radiating lines — the opposite of the Hering illusion.',
        explanation: 'Wilhelm Wundt (1896) showed that when parallel lines are placed inside a fan of radiating lines, they appear to curve inward toward each other. This is the geometric inverse of the Hering illusion — same mechanism, different placement. The local angle interactions between the radiating lines and the parallel lines create small perceived tilts that accumulate into an apparent curve. Each segment of the straight line is "repelled" by the nearest radiating line.',
        controls: [
            { type: 'range', id: 'numRays', label: 'Number of Rays', min: 8, max: 30, value: 18 },
            { type: 'checkbox', id: 'hideRays', label: 'Hide radiating lines' }
        ]
    },
    {
        id: 'impossible-trident',
        name: 'Impossible Trident',
        category: 'impossible',
        renderer: 'impossibleTrident',
        description: 'Three cylindrical prongs at the top merge into two rectangular prongs at the bottom — an object that cannot exist in 3D.',
        explanation: 'Also called the blivet or devil\'s tuning fork. The top of the figure shows three round prongs, while the bottom shows two rectangular channels. The middle prong belongs to both interpretations simultaneously, which is spatially impossible. Unlike the Penrose triangle, this figure cannot even be constructed as a 3D wireframe — it exploits the ambiguity between figure and ground in the spaces between the prongs.',
        controls: []
    },
    {
        id: 'vertical-horizontal',
        name: 'Vertical–Horizontal Illusion',
        category: 'size',
        renderer: 'verticalHorizontal',
        description: 'A vertical and horizontal line of identical length — the vertical one appears significantly longer.',
        explanation: 'One of the oldest known illusions, documented since the 19th century. Vertical extents are consistently overestimated by about 5–20% compared to horizontal ones. Several factors contribute: the visual field is wider than tall (so vertical space feels more "compressed"), eye movements are easier horizontally, and vertical lines may invoke a depth interpretation (height = distance). The T-shape enhances the effect because the horizontal line is bisected, making it appear shorter.',
        controls: [
            { type: 'range', id: 'length', label: 'Line Length', min: 30, max: 80, value: 50 },
            { type: 'checkbox', id: 'showGuides', label: 'Show equal length guides' }
        ]
    },
    {
        id: 'coffer',
        name: 'Coffer Illusion',
        category: 'ambiguous',
        renderer: 'coffer',
        description: 'This image contains 16 circles — but most people only see rectangular door panels at first.',
        explanation: 'The horizontal and vertical lines create a strong rectangular grid context that biases the brain toward seeing coffers (rectangular panels). The circles are formed by the same lines, but seeing them requires mentally "unbinding" the lines from the rectangular grouping and re-grouping them as curves. Once you see the circles (hint: look at the intersections of the vertical bars), they become easier to find — but the rectangular interpretation keeps pulling your attention back.',
        controls: [
            { type: 'checkbox', id: 'showCircles', label: 'Highlight the circles' }
        ]
    },
    {
        id: 'rotating-wheels',
        name: 'Pinna Rotating Wheels',
        category: 'motion',
        renderer: 'pinnaWheels',
        description: 'Move your head toward and away from the screen — the two rings appear to rotate in opposite directions.',
        explanation: 'Discovered by Baingio Pinna in 2000. Tilted micropatterns (small squares at angles) around each ring create directional motion signals when the image expands or contracts on your retina (from moving closer or farther). The inner and outer rings have opposite tilts, so they appear to rotate in opposite directions. This is a real neural computation — your motion processing system genuinely interprets the changing retinal image as rotation.',
        controls: [
            { type: 'range', id: 'numSquares', label: 'Elements', min: 16, max: 40, value: 28 },
        ]
    },
    {
        id: 'hollow-mask',
        name: 'Hollow Face Illusion',
        category: 'ambiguous',
        renderer: 'hollowMask',
        description: 'A concave (hollow) face mask appears to be a normal convex face — your brain refuses to see a hollow face.',
        explanation: 'The brain has such strong prior expectations about faces that it overrides actual depth cues. We encounter convex faces thousands of times daily but virtually never see concave ones. This top-down expectation is so powerful that even shading and shadow cues indicating a hollow surface are reinterpreted to fit the convex template. Even when you know it\'s hollow, the illusion persists — demonstrating that face perception is largely hardwired and resistant to cognitive override. Notably, this illusion is weakened in people with schizophrenia, suggesting altered top-down processing.',
        controls: [
            { type: 'range', id: 'rotation', label: 'Rotate', min: 0, max: 360, value: 0 },
            { type: 'checkbox', id: 'showHollow', label: 'Show depth shading (hollow truth)' }
        ]
    },
    {
        id: 'orbison',
        name: 'Orbison Illusion',
        category: 'geometric',
        renderer: 'orbison',
        description: 'A perfect square drawn over radiating lines appears distorted — its sides seem to bulge inward.',
        explanation: 'Described by William Orbison in 1939. The radiating lines create a virtual vanishing point, and the visual system interprets the scene as having depth. The square\'s edges are locally displaced by the orientation of the nearest radiating lines, similar to the Hering and Wundt illusions but applied to a closed shape. The result is that a perfect geometric figure appears warped by its context — straight lines bow, right angles skew.',
        controls: [
            { type: 'range', id: 'numRays', label: 'Number of Rays', min: 10, max: 30, value: 20 },
            { type: 'checkbox', id: 'hideRays', label: 'Hide radiating lines' }
        ]
    },
    {
        id: 'bezold-effect',
        name: 'Bezold Effect',
        category: 'color',
        renderer: 'bezoldEffect',
        description: 'The same colored stripes appear to be completely different hues depending on whether they alternate with black or white lines.',
        explanation: 'Named after Wilhelm von Bezold (1874), who noticed that adding black or white threads to a rug design changed the apparent color of the entire pattern. Unlike simultaneous contrast (which shifts perceived color away from the surround), assimilation shifts it toward the surround. Thin lines are especially susceptible — the visual system blends the colors of fine patterns rather than contrasting them. This is why the same red appears darker and richer with black lines, but lighter and pinker with white lines.',
        controls: []
    },
    {
        id: 'wagon-wheel',
        name: 'Wagon Wheel Effect',
        category: 'motion',
        renderer: 'wagonWheel',
        description: 'A spinning wheel appears to slow down, stop, or reverse direction — even though it\'s continuously accelerating.',
        explanation: 'In film and video, this is caused by temporal aliasing — the frame rate samples the spokes at positions that suggest backward motion. But remarkably, this effect also occurs in continuous light (real life), suggesting the brain samples visual information in discrete snapshots at roughly 13 Hz. When spoke movement between neural "frames" exceeds half the spoke spacing, the shortest perceived motion is backward. This was one of the first clues that visual perception may be fundamentally discrete, not continuous.',
        controls: [
            { type: 'range', id: 'spokes', label: 'Spokes', min: 4, max: 20, value: 12 },
            { type: 'range', id: 'speed', label: 'Speed', min: 1, max: 10, value: 5 },
        ]
    },
    {
        id: 'ames-window',
        name: 'Ames Window',
        category: 'ambiguous',
        renderer: 'amesWindow',
        description: 'A trapezoidal shape rotating 360° appears to oscillate back and forth instead — it never seems to complete a full turn.',
        explanation: 'Created by Adelbert Ames Jr. The trapezoidal shape mimics the perspective projection of a rectangular window seen at an angle — the larger end appears closer. As it rotates, the brain clings to this rectangular interpretation. When the trapezoid rotates past 180°, the larger end is now physically farther away, but the brain still interprets it as closer, perceiving a reversal rather than continued rotation. Objects attached to the window appear to pass impossibly through it.',
        controls: [
            { type: 'range', id: 'speed', label: 'Speed', min: 1, max: 5, value: 2 },
            { type: 'range', id: 'taper', label: 'Taper Amount', min: 20, max: 60, value: 40 },
        ]
    },
    {
        id: 'negative-afterimage',
        name: 'Negative Afterimage',
        category: 'afterimage',
        renderer: 'negativeAfterimage',
        description: 'Stare at the colored image for 20 seconds, then look at the white area — you\'ll see a ghostly image in complementary colors.',
        explanation: 'Prolonged viewing of a color fatigues the specific cone photoreceptors (red, green, or blue) responding to that color. When you then look at a neutral surface, the non-fatigued cones dominate, producing the complementary color. Red becomes cyan, green becomes magenta, blue becomes yellow. The afterimage is mapped in retinal coordinates, so it moves with your eyes. This is direct evidence that color perception involves opponent processing — each color channel has an opposite.',
        controls: []
    },
    {
        id: 'motion-induced-blindness',
        name: 'Motion-Induced Blindness',
        category: 'peripheral',
        renderer: 'motionInducedBlindness',
        description: 'Stare at the center — the stationary yellow dots disappear one by one, even though they never actually vanish.',
        explanation: 'Discovered by Bonneh, Cooperman & Sagi in 2001. When a global moving pattern surrounds stationary targets, the brain suppresses the static dots. This is related to the visual system\'s prioritization of motion — the moving pattern is "more interesting" and the static dots are treated as noise to be filtered out. The effect is strongest in peripheral vision and demonstrates that awareness is not simply a matter of whether light hits the retina — attention and context determine what we consciously see.',
        controls: [
            { type: 'range', id: 'speed', label: 'Rotation Speed', min: 1, max: 5, value: 2 },
        ]
    },
    {
        id: 'contrast-grating',
        name: 'Contrast Sensitivity',
        category: 'color',
        renderer: 'contrastGrating',
        description: 'A gradient of increasingly fine stripes that fade from high to low contrast — reveals your visual system\'s spatial frequency limits.',
        explanation: 'This Campbell-Robson contrast sensitivity function chart shows that our visual system is not equally sensitive to all spatial frequencies. We see medium frequencies (around 3–5 cycles per degree) best, with sensitivity falling off for both coarser and finer patterns. The U-shaped "disappearance boundary" you see is actually your personal contrast sensitivity function — a fundamental measurement of your visual system\'s transfer function, affected by focus, lighting, and even neurological conditions.',
        controls: []
    },
    {
        id: 'leaning-tower',
        name: 'Leaning Tower Illusion',
        category: 'geometric',
        renderer: 'leaningTower',
        description: 'Two identical parallel images side by side — the right one appears to lean away at a different angle.',
        explanation: 'Discovered by Frederick Kingdom et al. in 2007. When two images of the same receding scene are placed side by side, the visual system treats them as a single scene with two towers. Since parallel lines in the real world converge to a common vanishing point, two identical towers should converge toward each other. When they don\'t (because they\'re identical copies), the brain interprets the right tower as diverging — leaning further right. Won the 2007 Best Visual Illusion of the Year.',
        controls: [
            { type: 'range', id: 'gap', label: 'Gap Between', min: 5, max: 40, value: 15 },
        ]
    },
    {
        id: 'color-dove',
        name: 'Color Dove Illusion',
        category: 'color',
        renderer: 'colorDove',
        description: 'Two diamond shapes that appear to be different colors are actually the exact same shade — the surrounding hue context changes everything.',
        explanation: 'A variation of chromatic induction. The diamonds are identical in RGB values, but when one is surrounded by warm (orange/red) context and the other by cool (blue/green) context, the visual system shifts their perceived color in opposite directions. Unlike simple simultaneous contrast, this effect combines lightness, hue, and saturation shifts, showing that the brain\'s color processing integrates multiple dimensions of chromatic context simultaneously.',
        controls: [
            { type: 'checkbox', id: 'showProof', label: 'Connect to show same color' }
        ]
    },
    {
        id: 'peripheral-drift-circles',
        name: 'Peripheral Drift',
        category: 'motion',
        renderer: 'peripheralDriftCircles',
        description: 'A completely static image that appears to shimmer and rotate in your peripheral vision — nothing is actually moving.',
        explanation: 'A variant of the Rotating Snakes illusion using concentric rings with asymmetric luminance profiles. The specific pattern of dark-medium-light-white creates timing differences in neural responses to different luminance levels. The brain interprets these timing differences as motion signals. The effect is strongest immediately after a saccade (eye movement) and in peripheral vision, where temporal resolution is higher but spatial resolution is lower. Originally studied by Faubert & Herbert (1999).',
        controls: [
            { type: 'range', id: 'numRings', label: 'Rings', min: 3, max: 8, value: 5 },
        ]
    },
];
