import { Campaign } from '../types';

export const DEMO_CAMPAIGNS: Campaign[] = [
  {
    id: 'ecobottle',
    title: 'EcoBottle Thermal',
    brandName: 'EcoLiving Co.',
    brandLogo: '🍃',
    category: 'Sustainability',
    rewardAmount: 5,
    currencySymbol: '₹',
    estimatedMinutes: 2,
    thumbnail: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    tagline: 'The 100% Recyclable Vacuum Stainless Flask',
    description: 'Learn how EcoBottle eliminates single-use plastics while keeping your beverages at peak temperature all day long.',
    factsToLearn: [
      'Triple-layer vacuum insulation keeps drinks icy cold for 24 hours.',
      'Crafted from 100% ocean-bound recycled stainless steel.',
      'Spill-proof magnetic cap locks with a simple quarter-turn.'
    ],
    initialStepId: 'step_1',
    storySteps: {
      step_1: {
        id: 'step_1',
        title: 'Morning Rush in the Heat',
        text: 'It is 8:00 AM on a scorching 35°C morning. You pack your bag for a full day outdoors. You pour chilled iced tea with ice cubes into your EcoBottle and lock the cap.',
        videoUrl: 'https://videos.pexels.com/video-files/32090178/13679090_360_640_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'EcoBottle sitting on a sunny wooden table',
        badge: 'Start Journey',
        choices: [
          {
            id: 'c1_a',
            text: 'Leave bottle in hot car during afternoon errands',
            nextStepId: 'step_2a',
            factLearned: 'Triple-layer vacuum barrier blocks exterior heat radiation.'
          },
          {
            id: 'c1_b',
            text: 'Take bottle on a 5-mile sunny trail hike',
            nextStepId: 'step_2b',
            factLearned: 'Lightweight double-wall steel fits standard backpack pockets.'
          }
        ]
      },
      step_2a: {
        id: 'step_2a',
        title: 'The Car Heatwave Test',
        text: 'After 6 hours in a parked car under blazing sunlight, you open EcoBottle. Ice cubes are STILL floating inside! The triple-layer vacuum insulation completely stopped heat transfer.',
        videoUrl: 'https://videos.pexels.com/video-files/7815839/7815839-sd_240_426_25fps.mp4',
        image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Cold refreshing drink with ice cubes',
        badge: 'Fact #1: 24h Cold',
        choices: [
          {
            id: 'c2_a',
            text: 'Inspect the eco-friendly materials of the bottle',
            nextStepId: 'step_3',
            factLearned: 'Every bottle cleans up coastal waste lines.'
          }
        ]
      },
      step_2b: {
        id: 'step_2b',
        title: 'Summit Refreshment',
        text: 'Reaching the mountain peak, you take a gulp. The tea is as frosty cold as when poured at dawn! The triple-layer vacuum technology guarantees icy drinks for up to 24 full hours.',
        videoUrl: 'https://videos.pexels.com/video-files/6831206/6831206-sd_240_426_25fps.mp4',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Hiker resting with a beverage',
        badge: 'Fact #1: 24h Cold',
        choices: [
          {
            id: 'c2_b',
            text: 'Check where the steel came from',
            nextStepId: 'step_3',
            factLearned: '100% recycled ocean-bound steel.'
          }
        ]
      },
      step_3: {
        id: 'step_3',
        title: 'Cleaner Oceans, Zero Waste',
        text: 'You glance at the laser-engraved crest on the base. EcoBottle is manufactured entirely from 100% ocean-bound recycled stainless steel. Using just one EcoBottle prevents over 150 single-use plastic bottles from polluting sea life each year!',
        videoUrl: 'https://videos.pexels.com/video-files/7551214/7551214-sd_240_426_25fps.mp4',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        imageAlt: ' Pristine ocean shoreline',
        badge: 'Fact #2: Ocean Recycled',
        choices: [
          {
            id: 'c3_a',
            text: 'Test the leak-proof cap mechanism',
            nextStepId: 'step_4',
            factLearned: 'Magnetic quarter-turn lid prevents backpack leaks.'
          }
        ]
      },
      step_4: {
        id: 'step_4',
        title: 'Zero Spill Magnetic Lock',
        text: 'Tossing EcoBottle upside-down into your laptop bag, you hear a satisfying magnetic snap. The proprietary quarter-turn magnetic cap creates an airtight pressure seal that never leaks, even under high pressure!',
        videoUrl: 'https://videos.pexels.com/video-files/15772602/15772602-sd_240_426_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Sleek cap detail',
        badge: 'Fact #3: Quarter-Turn Lock',
        choices: [
          {
            id: 'c4_a',
            text: 'Ready for the Reward Quiz!',
            nextStepId: 'FINISH',
            factLearned: 'Story complete! Test your knowledge.'
          }
        ]
      }
    },
    quiz: [
      {
        id: 'q1',
        question: 'How long does EcoBottle keep beverages icy cold?',
        options: ['6 hours', '12 hours', '24 hours', '48 hours'],
        correctIndex: 2,
        explanation: 'EcoBottle uses triple-layer vacuum insulation to keep drinks cold for up to 24 hours.'
      },
      {
        id: 'q2',
        question: 'What eco-friendly material is EcoBottle crafted from?',
        options: ['100% ocean-bound recycled stainless steel', 'Biodegradable bamboo fiber', 'Single-use aluminum', 'Standard virgin plastic'],
        correctIndex: 0,
        explanation: 'It is built with 100% ocean-bound recycled stainless steel, removing ocean pollution.'
      },
      {
        id: 'q3',
        question: 'How does the EcoBottle leak-proof cap lock securely?',
        options: ['Screw top with 10 turns', 'Quarter-turn magnetic lock', 'Rubber stopper plug', 'Push-button latch'],
        correctIndex: 1,
        explanation: 'The magnetic quarter-turn lid seals tightly with a quick wrist motion.'
      }
    ]
  },
  {
    id: 'stepfit',
    title: 'StepFit Kinetic Shoes',
    brandName: 'StepFit Labs',
    brandLogo: '⚡',
    category: 'Fitness & Tech',
    rewardAmount: 10,
    currencySymbol: '₹',
    estimatedMinutes: 3,
    thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    tagline: 'Impact-Absorbing Running Shoes with Kinetic Rebound',
    description: 'Experience runners engineered with KineticGel technology that protects your knees and propels every stride forward.',
    factsToLearn: [
      'KineticGel midsole absorbs 90% joint impact and returns 40% bounce.',
      '360° FlyMesh upper keeps feet 5°C cooler during long workouts.',
      'Algae Foam outsole is 100% carbon neutral and eco-biodegradable.'
    ],
    initialStepId: 'step_1',
    storySteps: {
      step_1: {
        id: 'step_1',
        title: 'The Hard Concrete Jog',
        text: 'You step onto hard city pavement for a 5k jog. In conventional sneakers, knee joints take heavy impact spikes. You slide on the StepFit Kinetic shoes.',
        videoUrl: 'https://videos.pexels.com/video-files/34913017/14789460_360_640_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Runner starting on city trail',
        badge: 'Start Story',
        choices: [
          {
            id: 'c1_a',
            text: 'Sprint downhill on solid concrete',
            nextStepId: 'step_2a',
            factLearned: 'Absorbs 90% of harsh ground impact.'
          },
          {
            id: 'c1_b',
            text: 'Attempt a high-intensity interval training set',
            nextStepId: 'step_2b',
            factLearned: 'Rebounds 40% of spring energy back.'
          }
        ]
      },
      step_2a: {
        id: 'step_2a',
        title: 'Cushioning the Impact',
        text: 'Striking the heel on harsh asphalt feels surprisingly cloud-like! StepFit\'s KineticGel midsole absorbs 90% of joint impact while returning 40% energy back into your step.',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Shoe cushioning close up',
        badge: 'Fact #1: 90% Impact Cushioning',
        choices: [
          {
            id: 'c2_a',
            text: 'Check heat ventilation after 30 minutes',
            nextStepId: 'step_3',
            factLearned: 'FlyMesh keeps feet cool.'
          }
        ]
      },
      step_2b: {
        id: 'step_2b',
        title: 'Spring Propulsion',
        text: 'With every step, you feel an effortless push forward. The KineticGel midsole absorbs 90% of harsh shock and converts it into a 40% energy bounce!',
        videoUrl: 'https://videos.pexels.com/video-files/19685579/19685579-sd_240_426_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Running stride in action',
        badge: 'Fact #1: 40% Energy Rebound',
        choices: [
          {
            id: 'c2_b',
            text: 'Check breathability on a humid day',
            nextStepId: 'step_3',
            factLearned: 'FlyMesh active ventilation.'
          }
        ]
      },
      step_3: {
        id: 'step_3',
        title: '360° Airflow FlyMesh',
        text: 'Midway through your workout, your feet feel dry and relaxed. Micro-perforated 360° FlyMesh upper channels air directly through the footbed, keeping foot temperatures 5°C cooler than standard shoes.',
        videoUrl: 'https://videos.pexels.com/video-files/32240945/13749814_360_640_50fps.mp4',
        image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Mesh fabric breathability detail',
        badge: 'Fact #2: 5°C Cooler Feet',
        choices: [
          {
            id: 'c3_a',
            text: 'Look at the green sole technology',
            nextStepId: 'step_4',
            factLearned: 'Carbon neutral algae foam.'
          }
        ]
      },
      step_4: {
        id: 'step_4',
        title: 'Carbon-Neutral Algae Sole',
        text: 'Flipping the shoe over, you see a green speckled traction pattern. The outsole is harvested from invasive wild algae blooms, creating a 100% carbon-neutral biodegradable foam sole!',
        videoUrl: 'https://videos.pexels.com/video-files/33489922/14245066_360_640_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Eco friendly outsole texture',
        badge: 'Fact #3: Algae Carbon-Neutral',
        choices: [
          {
            id: 'c4_a',
            text: 'Unlock the ₹10 Quiz!',
            nextStepId: 'FINISH',
            factLearned: 'Story complete! Answer quiz.'
          }
        ]
      }
    },
    quiz: [
      {
        id: 'q1',
        question: 'How much joint impact does StepFit KineticGel absorb?',
        options: ['30%', '50%', '90%', '100%'],
        correctIndex: 2,
        explanation: 'KineticGel absorbs up to 90% of ground impact to protect knee joints.'
      },
      {
        id: 'q2',
        question: 'How much cooler do feet stay thanks to 360° FlyMesh?',
        options: ['1°C cooler', '5°C cooler', '10°C cooler', '15°C cooler'],
        correctIndex: 1,
        explanation: 'FlyMesh airflow maintains foot temperature 5°C cooler than standard sneakers.'
      },
      {
        id: 'q3',
        question: 'What eco material forms the carbon-neutral outsole?',
        options: ['Harvested wild algae foam', 'Recycled car tires', 'Synthetic PVC plastic', 'Crushed coconut shells'],
        correctIndex: 0,
        explanation: 'StepFit uses wild algae foam harvested from waterways to stay 100% carbon neutral.'
      }
    ]
  },
  {
    id: 'solarpod',
    title: 'SolarPod Pro Charger',
    brandName: 'Voltaic Gear',
    brandLogo: '☀️',
    category: 'Energy',
    rewardAmount: 8,
    currencySymbol: '₹',
    estimatedMinutes: 2,
    thumbnail: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80',
    tagline: 'Pocket Foldable Solar Generator & Fast Powerbank',
    description: 'Discover how SolarPod Pro recharges your devices anywhere on earth using high-efficiency solar cells.',
    factsToLearn: [
      'Monocrystalline solar cells achieve 24% solar conversion efficiency.',
      'Graphene 10,000 mAh battery charges phones 0 to 80% in 25 minutes.',
      'IP68 waterproof armor resists 2-meter drops and heavy downpours.'
    ],
    initialStepId: 'step_1',
    storySteps: {
      step_1: {
        id: 'step_1',
        title: 'Off-Grid Camping Emergency',
        text: 'Your phone battery drops to 2% while camping deep in the wilderness with no power outlets anywhere. You unfold the credit-card thin SolarPod Pro panels onto your backpack.',
        videoUrl: 'https://videos.pexels.com/video-files/33021372/14072370_360_640_60fps.mp4',
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Camping tent under open sky',
        badge: 'Start Story',
        choices: [
          {
            id: 'c1_a',
            text: 'Unfold solar panels under morning sunlight',
            nextStepId: 'step_2a',
            factLearned: '24% solar conversion efficiency.'
          },
          {
            id: 'c1_b',
            text: 'Set panels under overcast cloudy sky',
            nextStepId: 'step_2b',
            factLearned: 'Monocrystalline cells catch indirect ambient light.'
          }
        ]
      },
      step_2a: {
        id: 'step_2a',
        title: 'High-Efficiency Solar Harvesting',
        text: 'The solar status indicator turns bright blue immediately. SolarPod uses Grade-A monocrystalline cells achieving an industry-leading 24% solar energy conversion rate.',
        videoUrl: 'https://videos.pexels.com/video-files/28947724/12525577_360_640_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Solar panel array',
        badge: 'Fact #1: 24% Efficiency',
        choices: [
          {
            id: 'c2_a',
            text: 'Plug phone into the Graphene fast-charge port',
            nextStepId: 'step_3',
            factLearned: '0 to 80% in 25 minutes.'
          }
        ]
      },
      step_2b: {
        id: 'step_2b',
        title: 'Shade-Proof Power Generation',
        text: 'Even under tree canopy shade, power flows smoothly. Monocrystalline cells maintain 24% conversion efficiency by capturing a wide light spectrum.',
        videoUrl: 'https://videos.pexels.com/video-files/9790201/9790201-sd_360_640_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Solar cell technology',
        badge: 'Fact #1: 24% Efficiency',
        choices: [
          {
            id: 'c2_b',
            text: 'Plug phone into the Graphene fast-charge port',
            nextStepId: 'step_3',
            factLearned: 'Graphene ultra fast charge.'
          }
        ]
      },
      step_3: {
        id: 'step_3',
        title: 'Graphene Ultra-Fast Charging',
        text: 'Plugging in your smartphone, the battery meter zooms up! Powered by a 10,000 mAh internal Graphene battery core, SolarPod recharges phones from 0% to 80% in just 25 minutes.',
        videoUrl: 'https://videos.pexels.com/video-files/4631131/4631131-sd_226_426_25fps.mp4',
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Smartphone charging fast',
        badge: 'Fact #2: 0-80% in 25 Min',
        choices: [
          {
            id: 'c3_a',
            text: 'Accidentally drop SolarPod into a rocky river stream!',
            nextStepId: 'step_4',
            factLearned: 'IP68 waterproof and shockproof armor.'
          }
        ]
      },
      step_4: {
        id: 'step_4',
        title: 'IP68 Armor Defense',
        text: 'SolarPod falls off a rock into a rushing stream! You scoop it out unharmed — its rugged rubberized chassis features IP68 waterproofing and withstands 2-meter drops on solid granite!',
        videoUrl: 'https://videos.pexels.com/video-files/26793259/12007653_360_640_30fps.mp4',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Rugged outdoor nature trail',
        badge: 'Fact #3: IP68 Waterproof',
        choices: [
          {
            id: 'c4_a',
            text: 'Take the ₹8 Solar Quiz!',
            nextStepId: 'FINISH',
            factLearned: 'Story complete! Prove your knowledge.'
          }
        ]
      }
    },
    quiz: [
      {
        id: 'q1',
        question: 'What solar conversion efficiency do SolarPod monocrystalline cells achieve?',
        options: ['12%', '18%', '24%', '35%'],
        correctIndex: 2,
        explanation: 'SolarPod cells achieve a high 24% solar energy conversion efficiency.'
      },
      {
        id: 'q2',
        question: 'How fast can the 10,000 mAh Graphene battery charge a phone from 0% to 80%?',
        options: ['25 minutes', '60 minutes', '90 minutes', '3 hours'],
        correctIndex: 0,
        explanation: 'Graphene fast-charging powers smartphones from 0% to 80% in 25 minutes.'
      },
      {
        id: 'q3',
        question: 'What durability rating protects SolarPod against water and 2m drops?',
        options: ['IP44', 'IP68', 'NEMA 1', 'Standard plastic'],
        correctIndex: 1,
        explanation: 'It carries an IP68 rugged rating for water immersion and drop resistance.'
      }
    ]
  }
];
