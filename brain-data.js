// Brain model configuration and region data
const BRAIN_MODEL = {
    id: 'b2aac93ee4c440ed911f5765158edc9f',
    title: 'Regions of the Brain',
    embedUrl: 'https://sketchfab.com/models/b2aac93ee4c440ed911f5765158edc9f/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_watermark=0&ui_watermark_link=0'
};

const BRAIN_REGIONS = [
    {
        category: 'Cerebral Cortex',
        items: [
            {
                name: 'Cerebrum',
                color: '#ff6b8a',
                brief: 'Largest part of the brain',
                description: 'The cerebrum is the largest part of the human brain, making up about 85% of its total weight. Divided into two hemispheres connected by the corpus callosum, it is responsible for all voluntary actions, sensory processing, thought, reasoning, and memory. The outer layer — the cerebral cortex — is heavily folded to maximize surface area.',
                facts: [
                    'Contains approximately 16 billion neurons in the cortex',
                    'Divided into left and right hemispheres with specialized functions',
                    'The cortex, if unfolded, would cover roughly 2,500 cm²',
                    'Controls all voluntary movement and conscious thought'
                ]
            }
        ]
    },
    {
        category: 'Lobes',
        items: [
            {
                name: 'Frontal Lobe',
                color: '#ff6b8a',
                brief: 'Planning, personality & movement',
                description: 'The frontal lobe is the largest of the four major lobes, located at the front of each hemisphere. It governs executive functions such as planning, decision-making, and impulse control, as well as voluntary movement and expressive language. It is the seat of personality and social behavior.',
                facts: [
                    'Last brain region to fully mature — development continues into the mid-20s',
                    'Contains Broca\'s area, critical for speech production',
                    'Houses the primary motor cortex along the precentral gyrus',
                    'Damage can cause dramatic personality and behavioral changes'
                ]
            },
            {
                name: 'Parietal Lobe',
                color: '#4a7cff',
                brief: 'Touch, spatial awareness & navigation',
                description: 'The parietal lobe sits behind the frontal lobe and above the temporal lobe. It integrates sensory information from across the body — touch, temperature, pressure, and pain — and is essential for spatial awareness, navigation, and understanding the body\'s position in space.',
                facts: [
                    'Contains the primary somatosensory cortex for processing touch',
                    'Crucial for spatial reasoning and hand-eye coordination',
                    'Damage can cause hemispatial neglect — ignoring one side of space',
                    'Helps integrate visual and tactile information for object manipulation'
                ]
            },
            {
                name: 'Temporal Lobe',
                color: '#34d399',
                brief: 'Hearing, language & memory',
                description: 'Located on the sides of the brain beneath the lateral fissure, the temporal lobe is essential for auditory processing, language comprehension, and forming new memories. It houses several critical functional areas including the auditory cortex and structures of the limbic system.',
                facts: [
                    'Contains the primary auditory cortex for processing sound',
                    'Houses Wernicke\'s area for language comprehension',
                    'Includes the hippocampus, vital for memory formation',
                    'The fusiform gyrus here is key to recognizing faces'
                ]
            },
            {
                name: 'Occipital Lobe',
                color: '#fbbf24',
                brief: 'Visual processing & perception',
                description: 'The occipital lobe is the smallest of the four lobes, located at the very back of the brain. Despite its size, it is entirely devoted to visual processing — receiving raw visual data from the eyes and transforming it into the rich visual experience we perceive.',
                facts: [
                    'Contains the primary visual cortex (V1) and multiple association areas',
                    'Processes color, depth, form, and motion independently',
                    'Damage can cause cortical blindness even with healthy eyes',
                    'Works with temporal and parietal lobes for object and spatial recognition'
                ]
            }
        ]
    },
    {
        category: 'Functional Areas',
        items: [
            {
                name: 'Prefrontal Cortex',
                color: '#a78bfa',
                brief: 'Decision-making & working memory',
                description: 'The prefrontal cortex occupies the anterior part of the frontal lobe and is considered the neural basis of personality and cognition. It orchestrates complex cognitive behavior, decision-making, working memory, and the moderation of social behavior — essentially what makes us "us."',
                facts: [
                    'The last brain area to fully develop, not maturing until age 25+',
                    'Critical for working memory — holding information "online" for use',
                    'Central to moral reasoning, impulse control, and long-term planning',
                    'One of the most densely interconnected regions in the brain'
                ]
            },
            {
                name: 'Motor Cortex',
                color: '#ec4899',
                brief: 'Voluntary movement execution',
                description: 'The motor cortex is a strip of tissue along the precentral gyrus of the frontal lobe. It contains a topographic map of the body — the motor homunculus — and directly controls voluntary muscle movements on the opposite side of the body.',
                facts: [
                    'Organized as a body map where hands and face occupy the largest areas',
                    'Each hemisphere controls movement on the opposite side of the body',
                    'Works with the cerebellum and basal ganglia for smooth, coordinated motion',
                    'Damage causes paralysis (hemiplegia) on the contralateral side'
                ]
            },
            {
                name: 'Somatosensory Cortex',
                color: '#06b6d4',
                brief: 'Touch & body sensation processing',
                description: 'Located along the postcentral gyrus of the parietal lobe, directly behind the motor cortex, the somatosensory cortex processes tactile information from the entire body. Like the motor cortex, it contains a topographic body map — the sensory homunculus — where more sensitive body parts have larger representations.',
                facts: [
                    'Lips and fingertips have disproportionately large cortical representations',
                    'Processes touch, pressure, temperature, pain, and proprioception',
                    'Can reorganize after injury — a phenomenon called cortical plasticity',
                    'Damage causes numbness or loss of fine touch discrimination'
                ]
            },
            {
                name: 'Visual Cortex',
                color: '#f97316',
                brief: 'Processing visual information',
                description: 'The visual cortex, located in the occipital lobe, is the primary cortical region responsible for processing visual information. It contains a hierarchy of areas (V1 through V5) that progressively extract more complex features — from simple edges and orientations to complex objects and motion.',
                facts: [
                    'V1 (primary visual cortex) creates a retinotopic map of the visual field',
                    'V4 specializes in color processing, V5/MT in motion perception',
                    'Consumes more metabolic energy than almost any other cortical region',
                    'Can partially reorganize to process other senses in blind individuals'
                ]
            },
            {
                name: 'Wernicke\'s Area',
                color: '#14b8a6',
                brief: 'Language comprehension',
                description: 'Wernicke\'s area is located in the posterior part of the left superior temporal gyrus. Discovered by Carl Wernicke in 1874, it is crucial for understanding spoken and written language. Damage produces Wernicke\'s aphasia — fluent but nonsensical speech with severely impaired comprehension.',
                facts: [
                    'Connected to Broca\'s area via the arcuate fasciculus fiber bundle',
                    'Primarily located in the left hemisphere in most right-handed people',
                    'Damage causes fluent aphasia — speaking in grammatical but meaningless sentences',
                    'Works with surrounding areas to extract meaning from language'
                ]
            },
            {
                name: 'Fusiform Face Area (FFA)',
                color: '#f43f5e',
                brief: 'Face recognition',
                description: 'The fusiform face area is a region of the fusiform gyrus in the inferior temporal cortex that is selectively activated by faces. Discovered through fMRI studies in the 1990s, it is thought to be the neural basis of our remarkable ability to recognize and distinguish thousands of individual faces.',
                facts: [
                    'Shows significantly greater activation for faces than other objects',
                    'Damage can cause prosopagnosia — the inability to recognize faces',
                    'Expertise with non-face objects (e.g., cars for car experts) can also activate it',
                    'Develops and refines throughout childhood and adolescence'
                ]
            }
        ]
    },
    {
        category: 'Limbic System',
        items: [
            {
                name: 'Limbic System',
                color: '#a78bfa',
                brief: 'Emotion, memory & motivation',
                description: 'The limbic system is a set of interconnected structures buried deep within the brain that collectively govern emotion, motivation, memory, and certain aspects of behavior. Sometimes called the "emotional brain," it bridges the gap between higher cognitive functions and basic survival instincts.',
                facts: [
                    'Includes the amygdala, hippocampus, hypothalamus, and cingulate gyrus',
                    'Closely linked to the autonomic nervous system and stress responses',
                    'Plays a central role in forming emotional memories',
                    'Evolutionarily older than the cerebral cortex — shared with other mammals'
                ]
            },
            {
                name: 'Amygdala',
                color: '#ff6b8a',
                brief: 'Fear & emotional processing',
                description: 'The amygdala is an almond-shaped cluster of nuclei deep within the medial temporal lobes. It is the brain\'s emotional sentinel — rapidly evaluating stimuli for potential threats and triggering fear responses. It also plays a key role in emotional learning and the formation of emotional memories.',
                facts: [
                    'Can trigger the fight-or-flight response in milliseconds',
                    'Receives input before the conscious cortex — enabling rapid threat detection',
                    'Essential for fear conditioning and recognizing emotions in facial expressions',
                    'Hyperactivity is associated with anxiety disorders and PTSD'
                ]
            },
            {
                name: 'Hippocampus',
                color: '#4a7cff',
                brief: 'Memory formation & spatial navigation',
                description: 'The hippocampus is a seahorse-shaped structure in the medial temporal lobe that acts as the brain\'s memory gateway. It is essential for converting short-term experiences into long-term memories and plays a critical role in spatial navigation and creating cognitive maps of the environment.',
                facts: [
                    'One of the few brain regions that generates new neurons throughout life',
                    'London taxi drivers famously have enlarged hippocampi from navigation training',
                    'One of the first structures damaged in Alzheimer\'s disease',
                    'Named for its resemblance to a seahorse (Greek: hippos = horse, kampos = sea monster)'
                ]
            }
        ]
    },
    {
        category: 'Hindbrain',
        items: [
            {
                name: 'Cerebellum',
                color: '#34d399',
                brief: 'Coordination, balance & motor learning',
                description: 'The cerebellum — Latin for "little brain" — sits at the back of the brain beneath the occipital lobes. Despite being only about 10% of brain volume, it contains more than half of all the brain\'s neurons. It fine-tunes motor activity, maintains balance and posture, and is increasingly recognized for roles in cognition and emotion.',
                facts: [
                    'Contains over 50 billion neurons — more than the rest of the brain combined',
                    'Essential for learning new motor skills like riding a bike or playing piano',
                    'Damage causes ataxia — clumsy, uncoordinated movements',
                    'Recent research reveals roles in language, attention, and emotional regulation'
                ]
            },
            {
                name: 'Brainstem',
                color: '#f97316',
                brief: 'Vital autonomic functions',
                description: 'The brainstem is the stalk-like structure connecting the cerebrum to the spinal cord. It is the most evolutionarily ancient part of the brain, controlling the fundamental life-sustaining functions we never have to think about — breathing, heart rate, blood pressure, and consciousness itself.',
                facts: [
                    'Comprises the midbrain, pons, and medulla oblongata',
                    'Controls breathing, heart rate, blood pressure, and digestion automatically',
                    'All sensory and motor signals pass through it between brain and body',
                    'Regulates the sleep-wake cycle and levels of consciousness'
                ]
            }
        ]
    }
];
