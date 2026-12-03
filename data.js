// Video data used by the website.
// In a real project, this data would come from a backend API or database.

const videos = [
    {
        id: 1,
        title: "Learn HTML, CSS and JavaScript in One Video",
        channel: "Code Academy",
        subscribers: "420K",
        views: "1.2M views",
        viewsCount: 1200000,
        time: "2 weeks ago",
        duration: "45:18",
        likes: 48200,
        category: "Coding",
        thumbnail: "https://picsum.photos/seed/coding1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        description: "A complete beginner walkthrough covering HTML structure, CSS Flexbox and Grid, and basic JavaScript DOM manipulation.",
        comments: [
            { author: "Rohan Verma", text: "Super clear explanation, helped me finish my college assignment!", time: "3 days ago" },
            { author: "Maya Patel", text: "The CSS layout section at 18:30 made everything click.", time: "1 week ago" }
        ]
    },
    {
        id: 2,
        title: "Best Music Mix - Relax and Study",
        channel: "Music World",
        subscribers: "890K",
        views: "850K views",
        viewsCount: 850000,
        time: "1 month ago",
        duration: "1:02:10",
        likes: 31500,
        category: "Music",
        thumbnail: "https://picsum.photos/seed/music1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        description: "Chill instrumental beats for late-night coding, reading, and focused study sessions.",
        comments: [
            { author: "Alex Kim", text: "Listening to this while studying for finals.", time: "2 weeks ago" }
        ]
    },
    {
        id: 3,
        title: "JavaScript Projects for Beginners",
        channel: "Dev Simplified",
        subscribers: "310K",
        views: "540K views",
        viewsCount: 540000,
        time: "5 days ago",
        duration: "24:05",
        likes: 19400,
        category: "Coding",
        thumbnail: "https://picsum.photos/seed/coding2/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        description: "Build five small JavaScript projects from scratch including a to-do list, weather widget, and simple calculator.",
        comments: [
            { author: "Samir Khan", text: "Building small projects really is the best way to learn.", time: "2 days ago" }
        ]
    },
    {
        id: 4,
        title: "Top 10 Games You Should Play",
        channel: "Gaming Zone",
        subscribers: "1.4M",
        views: "2.1M views",
        viewsCount: 2100000,
        time: "3 days ago",
        duration: "15:42",
        likes: 76000,
        category: "Gaming",
        thumbnail: "https://picsum.photos/seed/gaming1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
        description: "Our favorite single-player and co-op games worth checking out this year, with gameplay clips and quick reviews.",
        comments: [
            { author: "Chris Evans", text: "Number 3 is still one of my all-time favorites.", time: "1 day ago" },
            { author: "Neha Sharma", text: "Great list, glad indie titles got a mention too.", time: "2 days ago" }
        ]
    },
    {
        id: 5,
        title: "How Computers Work - Complete Explanation",
        channel: "Tech School",
        subscribers: "650K",
        views: "720K views",
        viewsCount: 720000,
        time: "2 months ago",
        duration: "19:30",
        likes: 28900,
        category: "Education",
        thumbnail: "https://picsum.photos/seed/education1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        description: "From binary and logic gates to CPUs, RAM, and storage—how hardware turns electricity into software.",
        comments: [
            { author: "Daniel Lee", text: "Best visual breakdown of how memory works.", time: "3 weeks ago" }
        ]
    },
    {
        id: 6,
        title: "React JS Beginner Tutorial",
        channel: "Frontend Hub",
        subscribers: "275K",
        views: "430K views",
        viewsCount: 430000,
        time: "1 week ago",
        duration: "32:14",
        likes: 15800,
        category: "Coding",
        thumbnail: "https://picsum.photos/seed/react1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        description: "Learn components, props, and state in React by building a clean interactive app step by step.",
        comments: [
            { author: "Priya Nair", text: "Finally understood useState without getting confused.", time: "4 days ago" }
        ]
    },
    {
        id: 7,
        title: "Latest Technology News",
        channel: "Tech News",
        subscribers: "520K",
        views: "310K views",
        viewsCount: 310000,
        time: "6 hours ago",
        duration: "10:15",
        likes: 9400,
        category: "News",
        thumbnail: "https://picsum.photos/seed/news1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
        description: "Weekly roundup of major hardware announcements, browser updates, and developer tools.",
        comments: [
            { author: "Jordan Taylor", text: "Short and straight to the point as always.", time: "3 hours ago" }
        ]
    },
    {
        id: 8,
        title: "Guitar Chords Every Beginner Should Know",
        channel: "Guitar Lessons",
        subscribers: "780K",
        views: "980K views",
        viewsCount: 980000,
        time: "3 weeks ago",
        duration: "14:50",
        likes: 41000,
        category: "Music",
        thumbnail: "https://picsum.photos/seed/guitar1/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        description: "Master the 8 essential open chords and smooth transitions so you can start playing real songs right away.",
        comments: [
            { author: "Lucas Reed", text: "My fingers hurt less already after fixing my thumb position.", time: "1 week ago" }
        ]
    },
    {
        id: 9,
        title: "Building an Open World Racing Game",
        channel: "Gaming Zone",
        subscribers: "1.4M",
        views: "640K views",
        viewsCount: 640000,
        time: "1 week ago",
        duration: "21:08",
        likes: 23500,
        category: "Gaming",
        thumbnail: "https://picsum.photos/seed/gaming2/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        description: "Behind the scenes look at terrain streaming, car physics tuning, and frame-rate optimization.",
        comments: [
            { author: "Kiran Joshi", text: "The lighting on the dirt road looks awesome.", time: "5 days ago" }
        ]
    },
    {
        id: 10,
        title: "Physics Behind Everyday Things",
        channel: "Tech School",
        subscribers: "650K",
        views: "1.5M views",
        viewsCount: 1500000,
        time: "1 month ago",
        duration: "16:22",
        likes: 58300,
        category: "Education",
        thumbnail: "https://picsum.photos/seed/education2/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        description: "Why bridges don't collapse, how microwaves heat food, and other everyday science questions answered simply.",
        comments: [
            { author: "Hannah Brooks", text: "Really fun way to explain resonance!", time: "2 weeks ago" }
        ]
    },
    {
        id: 11,
        title: "Global Morning Headlines Summary",
        channel: "Daily Briefing",
        subscribers: "390K",
        views: "195K views",
        viewsCount: 195000,
        time: "4 hours ago",
        duration: "08:40",
        likes: 6100,
        category: "News",
        thumbnail: "https://picsum.photos/seed/news2/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        description: "Quick 8-minute catchup on science, climate, and world stories from today.",
        comments: [
            { author: "Omar Hassan", text: "Appreciate the calm delivery.", time: "2 hours ago" }
        ]
    },
    {
        id: 12,
        title: "CSS Grid vs Flexbox - When to Use Which",
        channel: "Code Academy",
        subscribers: "420K",
        views: "490K views",
        viewsCount: 490000,
        time: "9 days ago",
        duration: "12:36",
        likes: 21700,
        category: "Coding",
        thumbnail: "https://picsum.photos/seed/coding3/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
        description: "Practical examples comparing 1D Flexbox layouts with 2D CSS Grid layouts for responsive websites.",
        comments: [
            { author: "Tanya Gupta", text: "Used Grid for my portfolio gallery after watching this.", time: "4 days ago" }
        ]
    }
];
