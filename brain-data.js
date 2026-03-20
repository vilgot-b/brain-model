// Brain model data and region information
const BRAIN_MODELS = {
    limbic: {
        id: 'f4ebbb4224be447793a69abbd054e31f',
        title: 'Limbic System of the Brain',
        description: 'The limbic system is a group of interconnected structures deep within the brain involved in emotion, motivation, memory, and behavior.',
        embedUrl: 'https://sketchfab.com/models/f4ebbb4224be447793a69abbd054e31f/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_watermark=0&ui_watermark_link=0',
        regions: [
            {
                name: 'Hippocampus',
                color: '#4a7cff',
                brief: 'Memory formation',
                description: 'The hippocampus is a curved structure in the medial temporal lobe that plays a critical role in forming new memories and spatial navigation. It acts as a gateway for converting short-term memories into long-term storage.',
                facts: [
                    'Essential for episodic memory (personal experiences)',
                    'One of the first regions affected by Alzheimer\'s disease',
                    'Can generate new neurons throughout life (neurogenesis)',
                    'Named after its resemblance to a seahorse (Greek: hippos = horse, kampos = sea monster)'
                ]
            },
            {
                name: 'Amygdala',
                color: '#ff6b8a',
                brief: 'Emotional processing',
                description: 'The amygdala is an almond-shaped cluster of nuclei located deep within the temporal lobes. It is the brain\'s emotional center, playing a key role in processing fear, anxiety, and other emotions.',
                facts: [
                    'Processes fear responses and emotional memories',
                    'Involved in the fight-or-flight response',
                    'Connects to the prefrontal cortex for emotional regulation',
                    'Plays a role in social behavior and recognizing facial expressions'
                ]
            },
            {
                name: 'Thalamus',
                color: '#34d399',
                brief: 'Sensory relay station',
                description: 'The thalamus sits atop the brainstem and acts as the brain\'s central relay station. Almost all sensory information (except smell) passes through the thalamus before reaching the cortex.',
                facts: [
                    'Relays sensory signals to the appropriate cortical areas',
                    'Involved in sleep-wake cycle regulation',
                    'Plays a role in consciousness and alertness',
                    'Contains roughly 60 different nuclei with specialized functions'
                ]
            },
            {
                name: 'Hypothalamus',
                color: '#fbbf24',
                brief: 'Homeostasis control',
                description: 'Despite its small size (about the size of an almond), the hypothalamus controls many vital body functions. It serves as the link between the nervous system and the endocrine system.',
                facts: [
                    'Regulates body temperature, hunger, thirst, and fatigue',
                    'Controls the pituitary gland (master endocrine gland)',
                    'Manages circadian rhythms (internal body clock)',
                    'Influences emotional responses and behavior'
                ]
            },
            {
                name: 'Cingulate Gyrus',
                color: '#a78bfa',
                brief: 'Emotion & attention',
                description: 'The cingulate gyrus is an arch-shaped convolution situated just above the corpus callosum. It is an integral part of the limbic system, involved in emotion formation, learning, and memory.',
                facts: [
                    'Helps regulate emotions and pain processing',
                    'Involved in decision-making and impulse control',
                    'Plays a role in empathy and social cognition',
                    'The anterior portion is linked to error detection'
                ]
            },
            {
                name: 'Fornix',
                color: '#f97316',
                brief: 'Memory pathway',
                description: 'The fornix is a C-shaped bundle of nerve fibers that serves as the major output pathway from the hippocampus. It carries signals from the hippocampus to other parts of the limbic system.',
                facts: [
                    'Primary pathway connecting hippocampus to mammillary bodies',
                    'Damage can cause severe memory impairment',
                    'Contains approximately 1.2 million nerve fibers',
                    'Essential for recall of learned information'
                ]
            }
        ]
    },
    full: {
        id: '24ec03412dd8432bb0d3e750a72608e0',
        title: 'Brain Project',
        description: 'A comprehensive 3D model of the complete human brain, showing major structures and their spatial relationships.',
        embedUrl: 'https://sketchfab.com/models/24ec03412dd8432bb0d3e750a72608e0/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_watermark=0&ui_watermark_link=0',
        regions: [
            {
                name: 'Cerebral Cortex',
                color: '#ff6b8a',
                brief: 'Higher-order thinking',
                description: 'The cerebral cortex is the outermost layer of the brain, responsible for complex thought, language, consciousness, and voluntary muscle movement. It contains approximately 16 billion neurons.',
                facts: [
                    'Makes up about 82% of total brain mass',
                    'Thickness ranges from 1 to 4.5 millimeters',
                    'If unfolded, would cover about 2,500 square centimeters',
                    'Divided into four main lobes: frontal, parietal, temporal, occipital'
                ]
            },
            {
                name: 'Cerebellum',
                color: '#4a7cff',
                brief: 'Movement coordination',
                description: 'Located at the back of the brain beneath the occipital lobes, the cerebellum coordinates voluntary movements, balance, posture, and motor learning. Despite being only 10% of brain volume, it contains over half of all neurons.',
                facts: [
                    'Contains more neurons than the rest of the brain combined',
                    'Essential for fine motor control and coordination',
                    'Involved in cognitive functions like attention and language',
                    'Damage results in ataxia (loss of coordination)'
                ]
            },
            {
                name: 'Brain Stem',
                color: '#34d399',
                brief: 'Vital functions',
                description: 'The brain stem connects the brain to the spinal cord and controls many automatic functions essential for life, including breathing, heart rate, and blood pressure.',
                facts: [
                    'Consists of midbrain, pons, and medulla oblongata',
                    'Controls breathing, heart rate, and blood pressure',
                    'Regulates sleep cycles and consciousness',
                    'All cranial nerves (except I and II) originate here'
                ]
            },
            {
                name: 'Corpus Callosum',
                color: '#fbbf24',
                brief: 'Hemisphere connection',
                description: 'The corpus callosum is the largest white matter structure in the brain, consisting of roughly 200 million nerve fibers. It connects the left and right cerebral hemispheres and enables communication between them.',
                facts: [
                    'Contains about 200 million axonal fibers',
                    'Allows the two hemispheres to share information',
                    'Develops gradually through childhood and adolescence',
                    'Severing it (callosotomy) was historically used to treat epilepsy'
                ]
            },
            {
                name: 'Frontal Lobe',
                color: '#a78bfa',
                brief: 'Executive function',
                description: 'The frontal lobe occupies the front third of the cerebral cortex. It is responsible for executive functions including planning, decision-making, personality expression, and controlling social behavior.',
                facts: [
                    'Last brain region to fully mature (mid-20s)',
                    'Contains Broca\'s area (speech production)',
                    'Houses the primary motor cortex',
                    'Damage can cause dramatic personality changes'
                ]
            },
            {
                name: 'Occipital Lobe',
                color: '#06b6d4',
                brief: 'Visual processing',
                description: 'The occipital lobe is located at the back of the brain and is the primary visual processing center. It receives and interprets visual information from the eyes.',
                facts: [
                    'Contains the primary visual cortex (V1)',
                    'Processes color, shape, and motion information',
                    'Damage can cause cortical blindness',
                    'Works closely with temporal and parietal lobes for recognition'
                ]
            }
        ]
    },
    regions: {
        id: 'b2aac93ee4c440ed911f5765158edc9f',
        title: 'Regions of the Brain',
        description: 'An anatomical model highlighting the major functional regions of the human brain with distinct color coding.',
        embedUrl: 'https://sketchfab.com/models/b2aac93ee4c440ed911f5765158edc9f/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_watermark=0&ui_watermark_link=0',
        regions: [
            {
                name: 'Frontal Lobe',
                color: '#ff6b8a',
                brief: 'Planning & personality',
                description: 'The frontal lobe is the largest lobe and is located at the front of each cerebral hemisphere. It is crucial for voluntary movement, expressive language, and managing higher-level executive functions.',
                facts: [
                    'Involved in reasoning, planning, and problem-solving',
                    'Controls voluntary movement via the motor cortex',
                    'Essential for personality and emotional regulation',
                    'Prefrontal cortex enables abstract thinking and social behavior'
                ]
            },
            {
                name: 'Parietal Lobe',
                color: '#4a7cff',
                brief: 'Spatial awareness',
                description: 'The parietal lobe processes sensory information from the body, including touch, temperature, and spatial orientation. It integrates sensory input to form a coherent understanding of the world.',
                facts: [
                    'Contains the primary somatosensory cortex',
                    'Processes touch, pressure, temperature, and pain',
                    'Important for spatial reasoning and navigation',
                    'Damage can cause hemispatial neglect syndrome'
                ]
            },
            {
                name: 'Temporal Lobe',
                color: '#34d399',
                brief: 'Hearing & language',
                description: 'The temporal lobe is located on the sides of the brain, beneath the lateral fissure. It is crucial for processing auditory information, language comprehension, and memory formation.',
                facts: [
                    'Contains the primary auditory cortex',
                    'Houses Wernicke\'s area (language comprehension)',
                    'Includes the hippocampus for memory formation',
                    'Involved in face recognition (fusiform face area)'
                ]
            },
            {
                name: 'Occipital Lobe',
                color: '#fbbf24',
                brief: 'Vision processing',
                description: 'The occipital lobe is the smallest of the four lobes, located at the very back of the brain. It is entirely devoted to visual processing and interpretation.',
                facts: [
                    'Primary center for visual processing',
                    'Contains multiple visual association areas (V1-V5)',
                    'Processes depth, color, form, and motion',
                    'Damage can cause visual hallucinations or blindness'
                ]
            },
            {
                name: 'Cerebellum',
                color: '#a78bfa',
                brief: 'Balance & coordination',
                description: 'The cerebellum, or "little brain," is located behind the brain stem. It fine-tunes motor activity, coordination, and balance, and is increasingly recognized for its role in cognitive functions.',
                facts: [
                    'Contains more than 50% of all neurons in the brain',
                    'Crucial for learning new motor skills',
                    'Involved in timing and rhythm perception',
                    'Recent research links it to emotion and cognition'
                ]
            },
            {
                name: 'Brain Stem',
                color: '#f97316',
                brief: 'Autonomic control',
                description: 'The brain stem is the stalk-like structure connecting the brain to the spinal cord. It controls fundamental life functions and serves as a conduit for all information traveling between body and brain.',
                facts: [
                    'Controls involuntary functions (breathing, heartbeat)',
                    'Regulates the sleep-wake cycle',
                    'Relays motor and sensory signals',
                    'Manages reflexes like swallowing and vomiting'
                ]
            },
            {
                name: 'Prefrontal Cortex',
                color: '#06b6d4',
                brief: 'Decision making',
                description: 'The prefrontal cortex is the anterior part of the frontal lobe. It is considered the seat of personality and is essential for planning complex cognitive behavior, decision making, and moderating social behavior.',
                facts: [
                    'Last brain area to fully develop (age 25+)',
                    'Critical for working memory and attention',
                    'Involved in moral reasoning and impulse control',
                    'Highly connected to virtually all other brain regions'
                ]
            },
            {
                name: 'Motor Cortex',
                color: '#ec4899',
                brief: 'Movement control',
                description: 'The motor cortex is a strip of brain tissue along the precentral gyrus of the frontal lobe. It is responsible for planning, controlling, and executing voluntary movements.',
                facts: [
                    'Organized as a topographic map of the body (homunculus)',
                    'Hands and face have disproportionately large areas',
                    'Works with the cerebellum and basal ganglia for smooth movement',
                    'Damage causes paralysis on the opposite side of the body'
                ]
            }
        ]
    }
};
