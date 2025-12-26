export interface Facility {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  important_mentions: string[];
  icon: string;
  color: string;
}

export const facilitiesData: Facility[] = [
  {
    slug: "multimedia-classroom",
    title: "Multimedia Classroom",
    subtitle: "Immersive Learning Through Visual and Auditory Excellence",
    description: "Our Multimedia Classrooms are designed to transcend traditional rote learning by integrating dynamic sensory experiences into the daily curriculum. Equipped with high-definition projection systems and surround sound, these spaces allow educators to present complex concepts through engaging documentaries, animated diagrams, and interactive presentations. This visual-first approach caters to diverse learning styles, significantly improving retention rates and fostering a deeper conceptual understanding. By turning abstract theories into tangible visual narratives, we ensure that every lesson captures the student's imagination.",
    important_mentions: [
      "High-definition visual projection systems",
      "Surround sound audio for language immersion",
      "Digital content library integration",
      "Support for diverse learning styles"
    ],
    icon: "Monitor",
    color: "from-blue-500 to-blue-600"
  },
  {
    slug: "interactive-smart-board",
    title: "Interactive Smart Board",
    subtitle: "Revolutionizing Engagement with Touch-Responsive Pedagogy",
    description: "At the heart of our modern pedagogy lies the Interactive Smart Board, a powerful tool that transforms the whiteboard into a collaborative canvas. These touch-sensitive surfaces allow teachers and students to manipulate data, solve problems, and annotate presentations in real-time. This technology encourages active participation, allowing students to physically interact with their learning material rather than passively observing it. With internet connectivity and software integration, our Smart Boards bring the world into the classroom, making education a truly hands-on experience.",
    important_mentions: [
      "Multi-touch responsive interface",
      "Real-time digital annotation",
      "Gamified learning modules",
      "Instant cloud connectivity"
    ],
    icon: "Presentation",
    color: "from-purple-500 to-purple-600"
  },
  {
    slug: "digital-classroom",
    title: "Digital Class Room",
    subtitle: "A Seamless Ecosystem of Connected Education",
    description: "The Digital Class Room represents the convergence of hardware, software, and connectivity to create a holistic e-learning environment. Beyond simple display tools, this system integrates tablets, laptops, and a robust Learning Management System (LMS) to facilitate a paperless, future-ready workflow. Students can access assignments, collaborate on cloud-based projects, and utilize digital textbooks instantaneously. This environment prepares students for the professional world by fostering digital literacy and technical fluency from an early age, ensuring they are comfortable navigating complex digital landscapes.",
    important_mentions: [
      "Integrated Learning Management System (LMS)",
      "Cloud-based assignment submission",
      "Paperless workflow capabilities",
      "Collaborative digital workspaces"
    ],
    icon: "Laptop",
    color: "from-teal-500 to-teal-600"
  },
  {
    slug: "online-attendance-system",
    title: "Online Attendance System",
    subtitle: "Real-Time Accountability and Digital Record Keeping",
    description: "Efficiency meets transparency with our Online Attendance System. We have eliminated manual roll-calls and the potential for human error by digitizing the attendance process. Data is uploaded instantly to a centralized cloud database, providing school administration with immediate oversight of daily student presence. This system allows for the generation of comprehensive attendance reports, helping us identify patterns and intervene early if attendance issues arise. For parents, this ensures absolute confidence that their child's presence at school is accurately recorded and monitored every single day.",
    important_mentions: [
      "Instant cloud database updates",
      "Zero-error digital logging",
      "Historical data analysis",
      "Administrator dashboard oversight"
    ],
    icon: "ClipboardCheck",
    color: "from-green-500 to-green-600"
  },
  {
    slug: "auto-sms-system",
    title: "Auto SMS System",
    subtitle: "Instant Communication for Uninterrupted Parent-School Synergy",
    description: "Our Auto SMS System acts as a vital bridge between the institution and the home, ensuring that communication is never delayed. Whether it is an urgent weather alert, a reminder for an upcoming parent-teacher meeting, or a notification about school events, this system delivers information directly to parents' mobile devices. This proactive approach eliminates the 'lost circular' phenomenon and guarantees that guardians are always informed and aligned with school activities. It is a tool designed to foster a responsive and connected school community.",
    important_mentions: [
      "Emergency broadcast capabilities",
      "Event and holiday reminders",
      "Instant delivery verification",
      "Targeted group messaging"
    ],
    icon: "MessageSquare",
    color: "from-orange-500 to-orange-600"
  },
  {
    slug: "online-result-publish",
    title: "Online Result Publication",
    subtitle: "Transparent Academic Analytics at Your Fingertips",
    description: "We believe in empowering parents with detailed insights into their child's academic journey. Our Online Result Publication portal moves beyond simple report cards to offer comprehensive performance analytics. Parents can log in securely from anywhere to view detailed mark sheets, graphical progress comparisons, and teacher remarks. This transparency allows for a better understanding of a student's strengths and areas for improvement, facilitating constructive discussions about academic growth. It renders the days of waiting for physical transcripts obsolete, providing immediate access to academic data.",
    important_mentions: [
      "Secure parental login portal",
      "Graphical performance analysis",
      "Downloadable digital transcripts",
      "Historical grade tracking"
    ],
    icon: "BarChart3",
    color: "from-indigo-500 to-indigo-600"
  },
  {
    slug: "online-payment-sms",
    title: "Online Payment & Transaction Alerts",
    subtitle: "Secure Financial Transactions with Immediate Confirmation",
    description: "To streamline administrative processes and enhance convenience, we offer a robust Online Payment system coupled with instant SMS verification. Parents can pay tuition and fees via secure digital gateways, removing the risk and hassle of carrying cash. Upon every successful transaction, an automated SMS is triggered, providing an immediate digital receipt and confirmation. This system maintains a clear, auditable financial trail for both the school and the parent, ensuring total peace of mind regarding financial obligations.",
    important_mentions: [
      "Secure digital payment gateway",
      "Instant transaction confirmation SMS",
      "Automated fee reminders",
      "Transparent payment history log"
    ],
    icon: "CreditCard",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    slug: "school-library",
    title: "Modern Resource Centre & Library",
    subtitle: "Curating Knowledge for the Next Generation of Thinkers",
    description: "Our School Library is more than a collection of books; it is a vibrant hub of intellectual curiosity. Stocked with an extensive collection of fiction, non-fiction, reference materials, and academic journals, it caters to readers of all levels. Furthermore, the library is modernized with digital reading zones and access to global e-book repositories. It provides a quiet, disciplined environment for research and self-study, encouraging students to develop the critical habit of reading. We view the library as the soul of our academic infrastructure.",
    important_mentions: [
      "Extensive physical book collection",
      "Digital e-book repository access",
      "Designated quiet study zones",
      "Curated academic journals"
    ],
    icon: "BookOpen",
    color: "from-amber-500 to-amber-600"
  },
  {
    slug: "digital-lab",
    title: "Advanced Digital Computer Lab",
    subtitle: "Cultivating Technical Fluency in a High-Performance Environment",
    description: "Our Digital Lab is a state-of-the-art facility designed to prepare students for a technology-driven future. Equipped with the latest high-performance workstations and high-speed fiber internet, the lab supports a curriculum that spans from basic digital literacy to advanced coding and graphic design. It is a controlled, monitored environment where students can safely explore the internet for research and innovation. Regular hardware and software updates ensure that our students are always training on industry-standard tools.",
    important_mentions: [
      "High-spec student workstations",
      "High-speed fiber optic connectivity",
      "Coding and programming software",
      "Cyber-safety monitoring protocols"
    ],
    icon: "Cpu",
    color: "from-cyan-500 to-cyan-600"
  },
  {
    slug: "smart-id-card-attendance",
    title: "Smart ID & Biometric Attendance",
    subtitle: "Automated Safety Protocols and Entry Management",
    description: "Safety is paramount, and our Smart ID Card system creates a secure digital perimeter around the campus. Every student is issued an RFID-enabled ID card. When a student enters or exits the school gates, they tap their card on the sensors, instantly logging their time and triggering an automatic SMS notification to their parents. This ensures that guardians know exactly when their child has arrived at school and when they have left, providing an unparalleled layer of security and real-time location assurance.",
    important_mentions: [
      "RFID/NFC sensor technology",
      "Instant arrival/departure SMS",
      "Unauthorized entry prevention",
      "Durable, tamper-proof card design"
    ],
    icon: "IdCard",
    color: "from-rose-500 to-rose-600"
  },
  {
    slug: "student-transport",
    title: "Safe Student Transportation",
    subtitle: "Reliable, GPS-Tracked Commuting for Peace of Mind",
    description: "We extend our care beyond the classroom walls with our premium Student Transport service. Our fleet of modern buses is maintained to the highest safety standards and staffed by trained drivers and attendants. Each vehicle is equipped with GPS tracking systems, allowing the school administration to monitor routes and speeds in real-time. We ensure optimized routing to minimize travel time, making the commute comfortable and stress-free. With strict adherence to safety protocols, parents can rest assured that their children are in safe hands from door to door.",
    important_mentions: [
      "Real-time GPS fleet tracking",
      "Trained attendants on every bus",
      "Seatbelt and safety compliance",
      "Optimized route planning"
    ],
    icon: "Bus",
    color: "from-sky-500 to-sky-600"
  }
];

export const facilitiesLinks = facilitiesData.map(facility => ({
  title: facility.title,
  path: `/facilities/${facility.slug}`
}));
